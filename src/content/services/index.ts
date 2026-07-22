import type { Engine, Service } from "../types";
import { technologyServices } from "./technology";
import { infrastructureServices } from "./infrastructure";
import { commercialServices } from "./commercial";

export const services: Service[] = [
  ...technologyServices,
  ...infrastructureServices,
  ...commercialServices,
];

export const engines: Engine[] = ["technology", "infrastructure", "commercial"];

export function servicesByEngine(engine: Engine): Service[] {
  return services.filter((s) => s.engine === engine);
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
