document.addEventListener("DOMContentLoaded", () => {
  const API_BASE_URL = "http://localhost:8080/api";

  let customers = [];
  let credits = [];

  const sections = document.querySelectorAll(".content-section");
  const menuItems = document.querySelectorAll(".menu-item");
  const navigationButtons = document.querySelectorAll("[data-go]");

  const customerForm = document.getElementById("customer-form");
  const customerFormPanel = document.getElementById("customer-form-panel");
  const creditForm = document.getElementById("credit-form");
  const customerSearch = document.getElementById("customer-search");
  const notification = document.getElementById("notification");
  const pageTitle = document.getElementById("page-title");

  const sectionTitles = {
    home: "Dashboard",
    customers: "Clientes",
    credits: "Créditos",
    "new-credit": "Nueva solicitud",
  };

  document.body.animate(
    [
      {
        opacity: 0,
        transform: "translate3d(0,-25px,0)",
      },
      {
        opacity: 1,
        transform: "translate3d(0,0,0)",
      },
    ],
    {
      duration: 500,
      easing: "cubic-bezier(.16,1,.3,1)",
      fill: "both",
    },
  );

  const formatMoney = (value) => {
    const number = Number(value || 0);

    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(number);
  };

  const initials = (firstName, lastName) => {
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();
  };

  const employmentLabel = (value) => {
    const labels = {
      EMPLOYED: "Empleado",
      SELF_EMPLOYED: "Independiente",
      UNEMPLOYED: "Desempleado",
      RETIRED: "Jubilado",
      STUDENT: "Estudiante",
    };

    return labels[value] || value || "—";
  };

  const statusLabel = (status) => {
    const labels = {
      PENDING: "PENDIENTE",
      APPROVED: "APROBADA",
      REJECTED: "RECHAZADA",
    };

    return labels[status] || status || "—";
  };

  const showNotification = (message, error = false) => {
    if (!notification) {
      return;
    }

    notification.textContent = message;
    notification.classList.remove("show", "error");

    if (error) {
      notification.classList.add("error");
    }

    requestAnimationFrame(() => {
      notification.classList.add("show");
    });

    setTimeout(() => {
      notification.classList.remove("show");
    }, 2800);
  };

  const setApiStatus = (connected) => {
    const status = document.querySelector(".api-status");
    const system = document.querySelector(".system-status");

    if (status) {
      status.innerHTML = connected
        ? "<i></i> API CONECTADA"
        : "<i></i> API DESCONECTADA";
    }

    if (system) {
      system.classList.toggle("offline", !connected);
    }
  };

  const apiRequest = async (endpoint, options = {}) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

    if (!response.ok) {
      let message = `Error ${response.status}`;

      try {
        const data = await response.json();

        message = data.message || data.error || message;
      } catch {
        try {
          const text = await response.text();

          if (text) {
            message = text;
          }
        } catch {
          message = `Error ${response.status}`;
        }
      }

      throw new Error(message);
    }

    if (response.status === 204) {
      return null;
    }

    const contentType = response.headers.get("content-type");

    if (contentType && contentType.includes("application/json")) {
      return response.json();
    }

    return null;
  };

  const showSection = (sectionId) => {
    sections.forEach((section) => {
      section.classList.remove("active");
    });

    menuItems.forEach((item) => {
      item.classList.remove("active");
    });

    const section = document.getElementById(sectionId);

    const menuItem = document.querySelector(
      `.menu-item[data-section="${sectionId}"]`,
    );

    section?.classList.add("active");
    menuItem?.classList.add("active");

    if (pageTitle) {
      pageTitle.textContent = sectionTitles[sectionId] || "CreditFlow";
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    if (sectionId === "customers") {
      loadCustomers();
    }

    if (sectionId === "credits") {
      loadCredits();
    }

    if (sectionId === "new-credit") {
      populateCustomerSelect();
      updateSimulation();
    }
  };

  menuItems.forEach((item) => {
    item.addEventListener("click", () => {
      showSection(item.dataset.section);
    });
  });

  navigationButtons.forEach((button) => {
    button.addEventListener("click", () => {
      showSection(button.dataset.go);
    });
  });

  const renderCustomers = (list) => {
    const tbody = document.getElementById("customers-table-body");

    if (!tbody) {
      return;
    }

    if (!list.length) {
      tbody.innerHTML = `
                <tr>
                    <td colspan="6">
                        No hay clientes registrados.
                    </td>
                </tr>
            `;

      return;
    }

    tbody.innerHTML = list
      .map(
        (customer) => `
                <tr>
                    <td>#${customer.id ?? "—"}</td>

                    <td>
                        <div class="customer-name">
                            <div class="table-avatar">
                                ${initials(
                                  customer.firstName,
                                  customer.lastName,
                                )}
                            </div>

                            <strong>
                                ${customer.firstName || ""}
                                ${customer.lastName || ""}
                            </strong>
                        </div>
                    </td>

                    <td>
                        ${customer.documentNumber || "—"}
                    </td>

                    <td>
                        ${customer.email || "—"}
                    </td>

                    <td>
                        ${employmentLabel(customer.employmentStatus)}
                    </td>

                    <td>
                        ${formatMoney(customer.monthlyIncome)}
                    </td>
                </tr>
            `,
      )
      .join("");
  };

  const renderRecentCustomers = () => {
    const container = document.getElementById("recent-customers");

    if (!container) {
      return;
    }

    if (!customers.length) {
      container.innerHTML = `
                <div class="empty-message">
                    Todavía no hay clientes registrados.
                </div>
            `;

      return;
    }

    const recent = [...customers]
      .sort((a, b) => Number(b.id || 0) - Number(a.id || 0))
      .slice(0, 4);

    container.innerHTML = recent
      .map(
        (customer) => `
                <div class="recent-dashboard-row">

                    <div class="recent-dashboard-avatar">
                        ${initials(customer.firstName, customer.lastName)}
                    </div>

                    <div>
                        <strong>
                            ${customer.firstName || ""}
                            ${customer.lastName || ""}
                        </strong>

                        <span>
                            DNI ${customer.documentNumber || "—"}
                        </span>
                    </div>

                    <b>
                        #${customer.id ?? "—"}
                    </b>

                </div>
            `,
      )
      .join("");
  };

  const populateCustomerSelect = () => {
    const select = document.getElementById("credit-customer");

    if (!select) {
      return;
    }

    const currentValue = select.value;

    select.innerHTML = `
            <option value="">
                Seleccionar cliente
            </option>
        `;

    customers.forEach((customer) => {
      const option = document.createElement("option");

      option.value = customer.id;

      option.textContent = `${customer.firstName} ${customer.lastName} — DNI ${customer.documentNumber}`;

      select.appendChild(option);
    });

    if (currentValue) {
      select.value = currentValue;
    }
  };

  const loadCustomers = async () => {
    try {
      const data = await apiRequest("/customers");

      customers = Array.isArray(data) ? data : [];

      setApiStatus(true);

      renderCustomers(customers);
      renderRecentCustomers();
      populateCustomerSelect();
      updateStatistics();
    } catch (error) {
      setApiStatus(false);

      const tbody = document.getElementById("customers-table-body");

      if (tbody) {
        tbody.innerHTML = `
                    <tr>
                        <td colspan="6">
                            No se pudo conectar con el backend.
                        </td>
                    </tr>
                `;
      }
    }
  };

  const createCustomer = async (event) => {
    event.preventDefault();

    const firstName = document.getElementById("firstName")?.value.trim();

    const lastName = document.getElementById("lastName")?.value.trim();

    const documentNumber = document
      .getElementById("documentNumber")
      ?.value.trim();

    const email = document.getElementById("email")?.value.trim();

    const phone = document.getElementById("phone")?.value.trim();

    const birthDate = document.getElementById("birthDate")?.value;

    const employmentStatus = document.getElementById("employmentStatus")?.value;

    const monthlyIncome = Number(
      document.getElementById("monthlyIncome")?.value,
    );

    if (!firstName || !lastName || !documentNumber || !email) {
      showNotification("Completá los datos obligatorios.", true);

      return;
    }

    const customer = {
      firstName,
      lastName,
      documentNumber,
      email,
      phone,
      birthDate: birthDate || null,
      employmentStatus,
      monthlyIncome,
    };

    try {
      await apiRequest("/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(customer),
      });

      customerForm?.reset();

      customerFormPanel?.classList.add("hidden");

      showNotification("Cliente registrado correctamente.");

      await loadCustomers();
    } catch (error) {
      showNotification(
        error.message || "No se pudo registrar el cliente.",
        true,
      );
    }
  };

  const renderCredits = () => {
    const tbody = document.getElementById("credits-table-body");

    if (!tbody) {
      return;
    }

    if (!credits.length) {
      tbody.innerHTML = `
                <tr>
                    <td colspan="7">
                        No hay solicitudes registradas.
                    </td>
                </tr>
            `;

      return;
    }

    tbody.innerHTML = credits
      .map((credit) => {
        const customer = credit.customer || {};

        const status = String(credit.status || "PENDING").toLowerCase();

        return `
                    <tr>
                        <td>
                            #${credit.id ?? "—"}
                        </td>

                        <td>
                            <div class="customer-name">
                                <div class="table-avatar">
                                    ${initials(
                                      customer.firstName,
                                      customer.lastName,
                                    )}
                                </div>

                                <strong>
                                    ${customer.firstName || "Cliente"}
                                    ${customer.lastName || ""}
                                </strong>
                            </div>
                        </td>

                        <td>
                            ${formatMoney(credit.requestedAmount)}
                        </td>

                        <td>
                            ${credit.termMonths ?? "—"} meses
                        </td>

                        <td>
                            ${credit.interestRate ?? "—"}%
                        </td>

                        <td>
                            ${formatMoney(credit.estimatedInstallment)}
                        </td>

                        <td>
                            <span class="status ${status}">
                                ${statusLabel(credit.status)}
                            </span>
                        </td>
                    </tr>
                `;
      })
      .join("");
  };

  const loadCredits = async () => {
    try {
      const data = await apiRequest("/credits");

      credits = Array.isArray(data) ? data : [];

      setApiStatus(true);
      renderCredits();
      updateStatistics();
    } catch (error) {
      const tbody = document.getElementById("credits-table-body");

      if (tbody) {
        tbody.innerHTML = `
                    <tr>
                        <td colspan="7">
                            No se pudieron cargar las solicitudes.
                        </td>
                    </tr>
                `;
      }
    }
  };

  const updateSimulation = () => {
    const amount = Number(
      document.getElementById("requestedAmount")?.value || 0,
    );

    const months = Number(document.getElementById("termMonths")?.value || 0);

    const interestRate = 55;

    const interest = amount * (interestRate / 100);

    const total = amount + interest;

    const installment = months > 0 ? total / months : 0;

    const amountPreview = document.getElementById("preview-amount");

    const termPreview = document.getElementById("preview-term");

    const installmentPreview = document.getElementById("preview-installment");

    const ratePreview = document.getElementById("preview-rate");

    if (amountPreview) {
      amountPreview.textContent = formatMoney(amount);
    }

    if (termPreview) {
      termPreview.textContent = months > 0 ? `${months} meses` : "—";
    }

    if (installmentPreview) {
      installmentPreview.textContent = formatMoney(installment);
    }

    if (ratePreview) {
      ratePreview.textContent = `${interestRate}%`;
    }
  };

  const createCredit = async (event) => {
    event.preventDefault();

    const customerId = Number(
      document.getElementById("credit-customer")?.value,
    );

    const requestedAmount = Number(
      document.getElementById("requestedAmount")?.value,
    );

    const termMonths = Number(document.getElementById("termMonths")?.value);

    if (!customerId) {
      showNotification("Seleccioná un cliente.", true);

      return;
    }

    if (!requestedAmount || requestedAmount <= 0) {
      showNotification("Ingresá un monto válido.", true);

      return;
    }

    if (!termMonths || termMonths <= 0) {
      showNotification("Seleccioná un plazo válido.", true);

      return;
    }

    try {
      const credit = await apiRequest("/credits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerId,
          requestedAmount,
          termMonths,
        }),
      });

      creditForm?.reset();

      updateSimulation();

      showNotification(`Solicitud #${credit?.id ?? ""} creada correctamente.`);

      await loadCredits();

      showSection("credits");
    } catch (error) {
      showNotification(error.message || "No se pudo crear la solicitud.", true);
    }
  };

  const updateStatistics = () => {
    const customerCount = document.getElementById("customer-count");

    const creditCount = document.getElementById("credit-count");

    const approvedCount = document.getElementById("approved-count");

    const pendingCount = document.getElementById("pending-count");

    if (customerCount) {
      customerCount.textContent = customers.length;
    }

    if (creditCount) {
      creditCount.textContent = credits.length;
    }

    if (approvedCount) {
      approvedCount.textContent = credits.filter(
        (credit) => credit.status === "APPROVED",
      ).length;
    }

    if (pendingCount) {
      pendingCount.textContent = credits.filter(
        (credit) => credit.status === "PENDING",
      ).length;
    }
  };

  customerSearch?.addEventListener("input", (event) => {
    const search = event.target.value.trim().toLowerCase();

    if (!search) {
      renderCustomers(customers);
      return;
    }

    const filtered = customers.filter((customer) => {
      const searchable = [
        customer.firstName,
        customer.lastName,
        customer.documentNumber,
        customer.email,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchable.includes(search);
    });

    renderCustomers(filtered);
  });

  document
    .getElementById("show-customer-form")
    ?.addEventListener("click", () => {
      customerFormPanel?.classList.remove("hidden");

      setTimeout(() => {
        document.getElementById("firstName")?.focus();
      }, 100);
    });

  const closeCustomerForm = () => {
    customerFormPanel?.classList.add("hidden");

    customerForm?.reset();
  };

  document
    .getElementById("close-customer-form")
    ?.addEventListener("click", closeCustomerForm);

  document
    .getElementById("cancel-customer")
    ?.addEventListener("click", closeCustomerForm);

  customerForm?.addEventListener("submit", createCustomer);

  creditForm?.addEventListener("submit", createCredit);

  document
    .getElementById("requestedAmount")
    ?.addEventListener("input", updateSimulation);

  document
    .getElementById("termMonths")
    ?.addEventListener("input", updateSimulation);

  document.querySelector(".sidebar-brand")?.addEventListener("click", () => {
    showSection("home");
  });

  const initialize = async () => {
    await loadCustomers();
    await loadCredits();

    populateCustomerSelect();
    updateSimulation();
    updateStatistics();
  };

  initialize();
});
