import styles from "./admin.module.css";
import type {Metadata} from "next";
export const metadata:Metadata={title:"La Sutra Studio - Admin",description:"La Sutra staff workspace demo"};
export default function AdminLayout({children}:{children:React.ReactNode}){return <div className={styles.scope}>{children}</div>}
