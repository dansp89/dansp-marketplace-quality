// Desfaz chaos/dansp/up.ts: tira o balanceador, desliga as APIs do kind
// e devolve as do compose às portas 8080/8082/8083.
import { $ } from "bun";

const COMPOSE = process.env.COMPOSE_PROJECT ?? "dansp-minimal";
await $`docker rm -f dansp-kind-lb`.quiet().nothrow();
await $`kubectl delete namespace dansp --wait=false`.quiet().nothrow();
for (const s of ["control-plane-api", "commerce-api", "transaction-api", "worker"]) {
  await $`docker start ${COMPOSE}-${s}-1`.quiet().nothrow();
}
console.log("APIs do compose de volta em 8080/8082/8083.");
