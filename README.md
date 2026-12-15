# IT Asset Inventory Dashboard (AOI Training)

A React front end I built during my training at the Arab Organization for Industrialization (AOI). The main page pulls the organization's PC inventory from an internal REST API and shows it as a table: user, department, IP and MAC address, hostname, domain, switch port, Windows version and hardware specs. An asset inventory like this is the starting point for IT and security teams when tracing which device an IP or alert belongs to.

The project also covers React basics: routing with a shared layout, data fetching with hooks, and error handling for API calls.

## Pages

| Route | Content |
| --- | --- |
| `/` and `/home` | PC inventory table from the internal API (accepts objects or array rows and normalises them) |
| `/product` | Product grid from the public DummyJSON API |
| `/about`, `/customers` | Placeholder pages |

## Stack

React 19, React Router 7, Vite, Oxlint.

## Run

```bash
npm install
npm run dev
```

The inventory API address is set in `src/component/home.jsx` and only works inside the organization's network. The products page works anywhere.
