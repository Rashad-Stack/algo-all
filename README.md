# Algo - Advanced Algorithmic Trading Platform

A modern, feature-rich algorithmic trading platform built with React and TypeScript, designed for traders to create, analyze, and deploy custom trading strategies.

## 📖 Description

Algo is a comprehensive web application that empowers traders and investors with advanced tools for algorithmic trading. The platform provides an intuitive interface for building custom trading strategies, analyzing market data, and managing deployed strategies. With a focus on user experience and performance, Algo combines powerful analytics with an elegant, responsive design.

## 🛠️ Tech Stack

### Core Framework
- **React 19.1.1** - Modern UI library
- **TypeScript 5.9.3** - Type-safe development
- **Vite 7.1.7** - Lightning-fast build tool with HMR

### Routing & State Management
- **React Router 7.9.4** - Client-side routing
- **Redux Toolkit 2.9.2** - State management
- **Redux Persist 6.0.0** - Persistent state storage
- **React Redux 9.2.0** - React bindings for Redux

### UI Components & Styling
- **Tailwind CSS 4.1.16** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library
- **Tabler Icons** - Additional icon set
- **Recharts 3.4.1** - Data visualization and charts
- **Sonner** - Toast notifications

### Form Handling & Validation
- **React Hook Form 7.66.0** - Performant form management
- **Zod 4.1.12** - Schema validation
- **@hookform/resolvers** - Form validation resolvers

### Additional Features
- **@dnd-kit** - Drag and drop functionality
- **@tanstack/react-table** - Powerful table component
- **React Helmet Async** - Document head management
- **Next Themes** - Dark mode support
- **@faker-js/faker** - Mock data generation

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript ESLint** - TypeScript-specific linting
- **SWC** - Fast compilation

## ✨ Features

- 🔐 **Authentication System** - Complete auth flow with signup, signin, password recovery, and OTP verification
- 📊 **Dashboard** - Comprehensive overview of trading activities and performance metrics
- 🎯 **Strategy Management** - Create, deploy, and manage trading strategies
  - Pre-built strategies
  - Custom strategy creation
  - Deployed strategies monitoring
  - Public strategy marketplace
- 🔧 **Strategy Builder** - Visual interface for building custom trading algorithms
- 📈 **Strategy Analyzer** - Advanced analytics and backtesting tools
- 🎨 **Dark Mode** - Full dark mode support with theme persistence
- 📱 **Responsive Design** - Mobile-first, fully responsive interface
- 🔔 **Real-time Notifications** - Toast notifications for important events
- 🎭 **Platform Selection** - Multi-platform trading support
- 🧩 **Drag & Drop Interface** - Intuitive strategy building with drag-and-drop
- 📊 **Data Visualization** - Interactive charts and graphs for market analysis
- 🔄 **State Persistence** - Automatic state saving across sessions

## 📂 Project Structure

```
algo_all/
├── public/                    # Static assets
│   ├── icons/                # App icons and favicons
│   ├── images/               # Image assets
│   └── *.png, *.svg, *.ico  # Favicon files
├── src/
│   ├── app/                  # App-level configurations
│   │   └── dashboard/        # Dashboard data and configs
│   ├── components/           # Reusable components
│   │   ├── ui/              # UI component library (Radix-based)
│   │   ├── Header/          # Header component
│   │   ├── Footer/          # Footer component
│   │   ├── Modal/           # Modal components
│   │   ├── app-sidebar.tsx  # Application sidebar
│   │   ├── nav-*.tsx        # Navigation components
│   │   └── site-header.tsx  # Site header
│   ├── hooks/               # Custom React hooks
│   │   ├── use-mobile.ts
│   │   ├── use-media-query.ts
│   │   └── use-isomorphic-layout-effect.tsx
│   ├── lib/                 # Utility libraries
│   │   └── utils.ts         # Helper functions
│   ├── pages/               # Page components
│   │   ├── Home/            # Landing page
│   │   ├── auth/            # Authentication pages
│   │   ├── Dashboard/       # Dashboard page
│   │   ├── Strategies/      # Strategy management
│   │   ├── StrategyAnalyzer/ # Strategy analysis tools
│   │   └── StrategyBuilder/  # Strategy builder interface
│   ├── store/               # Redux store
│   │   ├── slices/          # Redux slices
│   │   ├── api/             # API integration
│   │   ├── index.ts         # Store configuration
│   │   └── rootReducer.ts   # Root reducer
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Application entry point
│   ├── routes.tsx           # Route definitions
│   └── index.css            # Global styles
├── dist/                    # Production build output
├── node_modules/            # Dependencies
├── .vscode/                 # VS Code settings
├── components.json          # shadcn/ui configuration
├── eslint.config.js         # ESLint configuration
├── index.html               # HTML entry point
├── package.json             # Project dependencies
├── tsconfig.json            # TypeScript configuration
├── tsconfig.app.json        # App TypeScript config
├── tsconfig.node.json       # Node TypeScript config
├── vite.config.ts           # Vite configuration
├── .prettierrc              # Prettier configuration
└── README.md                # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** (v18 or higher)
- **npm**, **yarn**, **pnpm**, or **bun** package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd advaith12389_tech_ace3_FO83626022F08_-800
   ```

2. **Install dependencies**
   ```bash
   # Using npm
   npm install

   # Using yarn
   yarn install

   # Using pnpm
   pnpm install

   # Using bun
   bun install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Build for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the development server with hot module replacement |
| `npm run build` | Build the project for production (includes TypeScript compilation) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check code quality |

## 🎨 Key Technologies Explained

### Vite + React + SWC
This project uses Vite with the SWC plugin for extremely fast development and build times. SWC provides faster compilation compared to Babel while maintaining full React Fast Refresh support.

### Tailwind CSS v4
The project uses the latest Tailwind CSS v4 with the Vite plugin for optimal performance and developer experience.

### Radix UI
All interactive components are built on Radix UI primitives, ensuring accessibility and customizability out of the box.

### Redux Toolkit
State management is handled by Redux Toolkit with Redux Persist for maintaining state across browser sessions.

## 🔧 Configuration Files

- **vite.config.ts** - Vite configuration with path aliases and plugins
- **tsconfig.json** - TypeScript compiler options
- **eslint.config.js** - ESLint rules and settings
- **.prettierrc** - Code formatting rules
- **components.json** - shadcn/ui component configuration

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Code Style

- Follow the existing code style
- Run `npm run lint` before committing
- Use Prettier for code formatting
- Write meaningful commit messages

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgements

- [React](https://react.dev/) - UI library
- [Vite](https://vite.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Radix UI](https://www.radix-ui.com/) - Component primitives
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management
- [React Router](https://reactrouter.com/) - Routing library
- [Recharts](https://recharts.org/) - Charting library
- [Lucide](https://lucide.dev/) - Icon library
- [shadcn/ui](https://ui.shadcn.com/) - UI component inspiration
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [ESLint](https://eslint.org/) - Code linting
- [Prettier](https://prettier.io/) - Code formatting

---

**Built with ❤️ for algorithmic traders**
