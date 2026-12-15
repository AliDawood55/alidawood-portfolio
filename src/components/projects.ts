import type { LucideIcon } from "lucide-react";
import { Activity, BookOpen, ShieldCheck, Stethoscope } from "lucide-react";

export type Project = {
  number: string;
  title: string;
  eyebrow: string;
  kind: string;
  description: string;
  highlights: string[];
  architecture: string;
  stack: string[];
  href: string;
  icon: LucideIcon;
  featured?: boolean;
  note?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "MedOrbit",
    eyebrow: "GRADUATION PROJECT · AN-NAJAH NATIONAL UNIVERSITY",
    kind: "Smart healthcare platform",
    description:
      "A collaborative digital healthcare platform built for Nablus, Palestine. MedOrbit brings patients and doctors together through appointment workflows, medical records, clinic discovery, messaging, and AI-assisted healthcare tools.",
    highlights: [
      "Patient and doctor accounts, Google Sign-In, appointment scheduling, and messaging.",
      "Clinic and facility discovery on a map using Leaflet and PostgreSQL/PostGIS.",
      "Doctor-authored medical records and prescriptions visible to patients.",
      "AI virtual doctor for symptom triage, RAG-backed medical Q&A, drug checking, and OCR report summaries, powered by a local Ollama model.",
      "Kafka-based outbox events, notifications, and event-driven recommendations.",
    ],
    architecture:
      "Vanilla HTML/CSS/JS + nginx frontend · Node.js/Express API · Python/FastAPI AI service · PostgreSQL/PostGIS · Apache Kafka and background workers · Flutter mobile app · Docker Compose",
    stack: ["Node.js", "Express", "Python", "FastAPI", "PostgreSQL", "PostGIS", "Kafka", "Ollama", "Docker", "Flutter"],
    href: "https://github.com/AliDawood55/MedOrbit",
    icon: Stethoscope,
    featured: true,
    note: "My contribution: primarily backend development, with additional frontend, database and Docker work in a collaborative team.",
  },
  {
    number: "02",
    title: "Sweet Management System",
    eyebrow: "SOFTWARE ENGINEERING · JAVA",
    kind: "Shop management application",
    description: "A collaborative Java application for managing users, inventory, orders and reporting.",
    highlights: ["Object-oriented design using SOLID principles and design patterns.", "JUnit-based testing and JavaFX user interfaces."],
    architecture: "Java · JavaFX · Maven · JUnit",
    stack: ["Java", "JavaFX", "Maven", "JUnit", "OOP"],
    href: "https://github.com/SweetNajah/sweet_system_2024",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "HealthPal Platform API",
    eyebrow: "BACKEND · HEALTHCARE REST API",
    kind: "Multi-role healthcare backend",
    description:
      "A backend REST API for a digital healthcare platform connecting patients, clinicians, donors, and volunteers with services that support care coordination and community health.",
    highlights: [
      "Registration, authentication, and role-based access for admins, doctors, NGOs, patients, and donors.",
      "Patient-to-doctor appointment booking and remote consultations with sessions and chat messages.",
      "Mental-health counseling, support groups, and trauma-support workflows.",
      "Sponsorship cases and donation tracking, medication requests and matching, and medical-equipment reservations.",
      "NGO missions and mobile-clinic coordination, public-health guides, real-time Server-Sent Events alerts, and OpenFDA medication-data integration.",
    ],
    architecture:
      "Node.js + Express 5 REST API · MySQL via mysql2 · Socket.IO · validation with Joi and Zod · API documentation with Swagger UI · automated tests with Vitest and Supertest",
    stack: ["Node.js", "Express 5", "MySQL", "REST API", "Socket.IO", "Joi", "Zod", "Vitest"],
    href: "https://github.com/AliDawood55/healthpal-platform-api",
    icon: Activity,
  },
  {
    number: "04",
    title: "Bazar System",
    eyebrow: "DISTRIBUTED SYSTEMS · COURSE PROJECT",
    kind: "Multi-tier online bookstore",
    description:
      "A distributed online bookstore demonstrating how replicated backend services, caching, cache invalidation, and round-robin load balancing work together under a Docker-based deployment.",
    highlights: [
      "Five-service Lab 2 topology: one frontend, two catalog replicas, and two order replicas.",
      "The frontend routes requests with round-robin balancing and caches book information in memory.",
      "Catalog replicas synchronize stock updates; order replicas synchronize order logs.",
      "Cache invalidation runs before catalog writes to avoid serving stale book information.",
      "CSV files persist catalog and order data; services communicate through REST APIs and JSON.",
    ],
    architecture:
      "Python Flask services · REST/JSON communication · Docker Compose · CSV persistence · in-memory cache · round-robin load balancer",
    stack: ["Python", "Flask", "REST API", "Docker", "Replication", "Caching", "Load Balancing"],
    href: "https://github.com/AliDawood55/bazar-system",
    icon: BookOpen,
    note: "The repository reports a 72.84% improvement for repeated item-info queries with caching (15.72 ms → 4.27 ms average in its documented experiment).",
  },
  {
    number: "05",
    title: "USB Sentinel",
    eyebrow: "SYSTEMS PROGRAMMING · SECURITY TOOL",
    kind: "Offline-first USB malware scanner",
    description:
      "A C17 scanning engine that inspects USB storage devices read-only by default. It is designed to make scan results transparent: checks that are skipped or incomplete are reported rather than presented as a clean scan.",
    highlights: [
      "Four detectors: autorun.inf inspection, suspicious-filename detection, Windows .lnk shortcut inspection, and SHA-256 signature matching.",
      "Windows release includes a CLI, native GUI, and installer; Linux release includes a CLI and browser-based local GUI.",
      "Produces matching JSON and CSV reports plus a human-readable text report.",
      "Runs unelevated and never requests administrator access; unavailable raw-device checks are explicitly marked as skipped.",
      "The repository documents AddressSanitizer and MSVC static-analysis hardening, plus known validation limitations.",
    ],
    architecture:
      "C17 · CMake · Windows native GUI and CLI · Linux CLI and local browser GUI · CTest · JSON/CSV reporting",
    stack: ["C17", "CMake", "Windows", "Linux", "Win32", "CTest", "SHA-256"],
    href: "https://github.com/AliDawood55/USB-Sentinel",
    icon: ShieldCheck,
    note: "Repository README identifies v1.2.1 as the current release.",
  },
];
