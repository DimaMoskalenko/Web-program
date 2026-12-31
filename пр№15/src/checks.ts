
import { DEFAULT_QUERY, PER_PAGE } from "./types/catalog-query.js";
import { NotFoundError } from "./errors.js";
import { createHttpService, parsePageResponse } from "./http-service.js";
import { createMockService } from "./mock-service.js";
import { buildCatalogParams, readCatalogQuery, writeCatalogQuery } from "./catalog-query.js";
import { paginate } from "./paginate.js";
import { diffItem, isEmptyPatch } from "./item-diff.js";
import { readNotice } from "./notice.js";
const base = { id: "g1", title: "Відьмак 3", genre: "RPG", price: 599, releaseYear: 2015, completionHours: 110, addedAt: "2026-01-10", platforms: ["PC"] as const, description: "RPG", inStock: true };
const { id: _, ...newItem } = base;
const http = createHttpService("http://localhost:3000/", async (u, init) => new Response(JSON.stringify(init?.method === "POST" ? { ...base, id: "g99" } : { ...base, price: 99 }), { status: init?.method === "POST" ? 201 : 200 }));
const created = await http.createItem(newItem);
console.assert(created.id === "g99" && isEmptyPatch(diffItem(base, newItem)) && diffItem(base, { ...newItem, price: 99 }).price === 99, "crud+diff");
let got404 = false;
try { await createHttpService("http://localhost:3000/", async () => new Response("{}", { status: 404 })).deleteItem("x"); } catch (e) { got404 = e instanceof NotFoundError; }
console.assert(got404 && readCatalogQuery(new URLSearchParams("page=-2")).page === 1 && writeCatalogQuery(DEFAULT_QUERY) === "", "query");
console.assert(buildCatalogParams(DEFAULT_QUERY, PER_PAGE)._per_page === "6" && paginate([], 1, 6).pages === 1, "paginate");
console.assert(parsePageResponse(JSON.stringify({ pages: 3, items: 14, data: [base] }), 1)?.total === 14, "page");
const mock = createMockService({ initialItems: [base], createId: () => "m1" });
await mock.createItem(newItem); await mock.updateItem("m1", { price: 123 }); await mock.deleteItem("m1");
console.assert((await mock.getItems()).length === 1 && readNotice("created") === "created" && readNotice("bad") === null, "mock+notice");
console.log("LAB 15 CHECKS PASSED");

