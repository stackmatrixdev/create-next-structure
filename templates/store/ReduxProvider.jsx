/**
 * Redux Store Provider
 * Responsibility: Wrap the app with Redux store
 *
 * USAGE GUIDE:
 * - Import this in your root layout (app/layout.jsx)
 * - Wrap all components that need access to Redux store
 *
 * EXAMPLE:
 * ```jsx
 * import { ReduxProvider } from '@/store/ReduxProvider';
 *
 * export default function RootLayout({ children }) {
 *   return (
 *     <html lang="en">
 *       <body>
 *         <ReduxProvider>
 *           {children}
 *         </ReduxProvider>
 *       </body>
 *     </html>
 *   );
 * }
 * ```
 */

"use client";

import { Provider } from "react-redux";
import { store } from "./store";

export function ReduxProvider({ children }) {
  return <Provider store={store}>{children}</Provider>;
}
