"use client"

import Image from "next/image";
import styles from "./page.module.css";
import { Tabs } from "@/components/tabs";
import { CryptoToCash } from "@/components/ui/crypto-to-cash";
import { CashToCrypto } from "@/components/ui/cash-to-crypto";

export default function Home() {
  return (
    <div className={styles.page}>
         <main className={styles.main}>
        <Tabs links={["Crypto to Cash", "Cash to Crypto", "Crypto to Fiat loan"]}
          components={[CryptoToCash, CashToCrypto]} />

      </main>
    </div>
  );
}
