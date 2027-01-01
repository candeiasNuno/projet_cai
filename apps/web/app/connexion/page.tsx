"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NavBar } from "@/components/navBar/NavBar";
import { connexionUtilisateurApi } from "@/lib/api";
import "../styles/auth.css";

export default function ConnexionPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const data = await connexionUtilisateurApi({
        email: email.trim(),
        mot_de_passe: motDePasse,
      });

      localStorage.setItem("repairloop_user", JSON.stringify(data.user));
      router.push("/");
    } catch (err) {
      console.error("error connnection", err);
    }
  }

  return (
    <>
      <NavBar />
      <main className="auth-page">
        <section className="auth-card">
          <h1>Se connecter</h1>
          <p>
            Connectez-vous à votre compte RepairLoop pour gérer vos demandes ou
            devis.
          </p>

          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email">Adresse email</label>
              <input
                id="email"
                type="email"
                required
                placeholder="jean.dupont@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="motDePasse">Mot de passe</label>
              <input
                type="text"
                id="motDePasse"
                required
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
              />
            </div>

            <button type="submit">Se connecter</button>
          </form>
        </section>
      </main>
    </>
  );
}
