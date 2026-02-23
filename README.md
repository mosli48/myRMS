# 🏛️ Records Management System (RMS)

**MyRMS** is a modular, scalable **Records Management System (RMS)** built with **React + Vite**, designed to demonstrate enterprise-grade frontend architecture, separation of concerns, and maintainable component design.

> ⚠️ This project was developed as a technical demonstration for recruitment purposes.

## ✨ Overview

This system simulates a real-world enterprise Records Management platform supporting:

* Record lifecycle management
* Dashboard analytics & reporting
* Entity and domain configuration
* Audit & security modules
* Workflow visualization
* Multi-language support (EN / FR / AR)

The architecture emphasizes:

* Feature modularity
* Reusable component design
* Config-driven UI
* Clean separation between UI, domain logic, and configuration

![alt text](MyRMS.png)


## 🧱 Tech Stack

* **React 18**
* **Vite**
* **JavaScript (ES6+)**
* **Component-driven architecture**
* **i18n (multi-language support)**
* **ESLint**
* **Jest / Testing Library**

## 📂 Project Structure

```
src/
│
├── pages/                 # Route-level screens (feature entry points)
│
├── components/
│   ├── dashboard/         # Analytics & widgets
│   ├── records/           # Record-specific components
│   ├── shared/            # Cross-feature reusable components
│   └── ui/                # Low-level UI building blocks
│
├── model/
│   ├── entities/          # Business entities
│   ├── stores/            # State/domain stores
│   └── domain.js          # Core domain logic
│
├── config/                # Config-driven behavior (dashboard, settings)
├── lib/                   # Utilities & helpers
├── i18n/                  # Localization files
│
├── Layout.jsx             # Application layout shell
├── App.jsx                # Root component
└── main.jsx               # Entry point
```

---

# 🏗️ Architecture Decisions

This project intentionally follows several architectural principles commonly used in enterprise frontend systems.

---

## 1️⃣ Feature-Based Modular Structure

Instead of organizing purely by technical type, the system groups components by **feature domain**:

* `records/`
* `dashboard/`
* `shared/`

This improves:

* Scalability
* Team collaboration
* Code discoverability

## 2️⃣ Separation of Concerns

The application separates:

| Layer         | Responsibility            |
| ------------- | ------------------------- |
| `pages/`      | Route-level composition   |
| `components/` | Reusable UI blocks        |
| `model/`      | Domain & business logic   |
| `config/`     | Declarative configuration |
| `lib/`        | Utilities                 |
| `i18n/`       | Localization              |

This mirrors clean architecture principles adapted for frontend systems.

## 3️⃣ Config-Driven UI

Dashboard behavior is partially driven by configuration (`DASHBOARD_CONFIG.jsx`).

Benefits:

* UI behavior can be modified without deep component changes
* Encourages declarative design
* Easier testing & extension

## 4️⃣ Reusable UI Layer

The `ui/` and `shared/` layers abstract common patterns:

* View toggles
* Error boundaries
* Layout components
* Notification handling

This prevents duplication and improves maintainability.

## 5️⃣ Internationalization by Design

Localization is not an afterthought.

* Language JSON files separated per locale
* Centralized i18n initialization
* RTL support ready (for Arabic)

## 6️⃣ Testable Components

Example test files:

* `RecordHeader.test.jsx`
* `ViewToggle.test.jsx`

The goal is to demonstrate:

* Isolated component testing
* Clear component boundaries
* Predictable behavior

# 🚀 Getting Started

### Install

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build Production

```bash
npm run build
```

# 🌍 Localization

Supported languages:

* 🇺🇸 English
* 🇫🇷 French
* 🇸🇦 Arabic

Translation files:

```
src/i18n/
```

Here’s a clean, reformulated version of your backend section, mentioning **JSON Server** and **Express** as local alternatives:


## Backend Part

The API can be hosted on any backend platform (e.g., **PythonAnywhere**) or run locally using alternatives like **JSON Server** or an **Express.js** server. The backend should implement the following routes:

```python
@app.route("/", methods=["GET", "OPTIONS"])
@app.route("/RecordCreate", methods=["GET", "OPTIONS"])
@app.route("/RecordDetail", methods=["GET", "OPTIONS"])
@app.route("/Dashboard", methods=["GET", "OPTIONS"])
@app.route("/Records", methods=["GET", "OPTIONS"])
@app.route("/<path:path>")
@app.route("/records", methods=["GET", "OPTIONS"])
@app.route("/record", methods=["GET"])
@app.route("/user", methods=["GET", "OPTIONS"])
@app.route("/stats", methods=["GET", "OPTIONS"])
@app.route("/notifications", methods=["GET", "OPTIONS"])
@app.route("/depcounts", methods=["GET", "OPTIONS"])
@app.route("/staCounts", methods=["GET", "OPTIONS"])
@app.route("/recent_activity", methods=["GET", "OPTIONS"])
@app.route("/expirecords", methods=["GET", "OPTIONS"])
@app.route("/filtrecords", methods=["GET", "OPTIONS"])
```

> **Note:** Using **JSON Server** or **Express.js**, you can mock or serve this API locally without needing an external hosting platform.

# 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

# 🎯 Design Goals

This project demonstrates:

* Enterprise frontend structure
* Scalable React architecture
* Clean separation of concerns
* Config-driven UI patterns
* Professional code organization

# 👨‍💻 Author

Developed by: **Mohammed Slimane**<br>
Portions of this application were created with the assistance of AI tools.
