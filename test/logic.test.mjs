import assert from "node:assert/strict";
import { test } from "node:test";
import { bookingMessage, fare, whatsappUrl } from "../src/logic.js";

test("fare one way and round trip", () => {
  assert.equal(fare(100, 14, false), 1400);
  assert.equal(fare(100, 14, true), 2800);
});

test("booking message and link", () => {
  const text = bookingMessage("SafarSathi", { route: "Deoghar", car: "SUV", round: false, total: 2850 }, { name: " Riya ", pickup: " Sector 4 ", date: "2026-12-20", time: "06:00" });
  assert.equal(text, "Cab request for SafarSathi\nName: Riya\nPickup: Sector 4\nDrop: Deoghar\nTrip: One way\nCar: SUV\nDate: 20-12-2026\nTime: 06:00\nEstimated fare: Rs 2850");
  assert.ok(whatsappUrl("", "a b").startsWith("https://wa.me/?text=a%20b"));
});
