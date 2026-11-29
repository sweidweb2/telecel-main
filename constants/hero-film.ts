/**
 * Hero film switch. Kept out of the "use client" film module: a server
 * component importing a plain value from a client module gets a client
 * reference (always truthy), not the value.
 */
export const HERO_FILM_ENABLED = process.env.NEXT_PUBLIC_HERO_FILM === "true";
