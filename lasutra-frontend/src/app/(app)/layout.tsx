import type { ReactNode } from "react";
import styles from "./shared/components/Storefront.module.css";
export default function StorefrontLayout({children}:{children:ReactNode}){return <div className={styles.scope}>{children}</div>}
