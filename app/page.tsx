"use client";
import React from "react";
import Welcome from "./ui/Welcome";
export default function Home() {
    return (
        <>
            <main className="bg-black">
                <section id="welcome">
                    {<Welcome />}
                </section>
                <section id="about" className="h-screen flex items-center justify-center bg-gray-800 text-white">About Section</section>
                <section id="skill" className="h-screen flex items-center justify-center bg-gray-700 text-white">Skill Section</section>
                <section id="project" className="h-screen flex items-center justify-center bg-gray-600 text-white">Project Section</section>
                <section id="contact" className="h-screen flex items-center justify-center bg-gray-500 text-white">Contact Section</section>
            </main>
        </>
    );
  }