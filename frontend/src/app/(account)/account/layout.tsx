import type {ReactNode} from "react";
import {Header,Footer} from "@/app/(app)/shared/components/Header";import storefrontStyles from "@/app/(app)/shared/components/Storefront.module.css";import AccountAccess from "../shared/AccountAccess";
export default function AccountLayout({children}:{children:ReactNode}){return <main className={"client-storefront-shell "+storefrontStyles.scope}><Header/><AccountAccess>{children}</AccountAccess><Footer/></main>}
