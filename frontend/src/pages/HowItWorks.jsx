import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const steps = [
  {
    step: "01",
    title: "Create your campus workspace",
    description:
      "Register your institution in under a minute and configure roles for administrators, teachers, and students.",
  },
  {
    step: "02",
    title: "Add courses and enroll students",
    description:
      "Organize classes, assign instructors, and manage student records from a single secure portal.",
  },
  {
    step: "03",
    title: "Track progress everywhere",
    description:
      "Log in securely from desktop or mobile to view rosters, assignments, and announcements in real time.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-linear-to-b from-brand-50 to-white py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
            Simple 3-Step Setup
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            How CampusHub works
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Get your entire campus up and running in three straightforward steps.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <Card key={item.step} className="flex flex-col">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-sm font-bold text-white">
                {item.step}
              </div>
              <h2 className="mt-5 text-xl font-semibold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-2 flex-1 text-slate-600">{item.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <Button as={Link} to="/contact">
            Contact our team
          </Button>
          <Button as={Link} to="/" variant="outline">
            Back to home
          </Button>
        </div>
      </Container>
    </section>
  );
}
