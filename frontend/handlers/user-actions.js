import { deleteUser } from "../services/services-http.js";

const container = document.querySelector(".data-content");

function handlerUserActions(onUserDeleted) {
  container.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-action]");

    if (!btn) return;

    if (btn.dataset.action === "delete") {
      const id = btn.closest("tr")?.dataset.userId;

      if (!id) return;

      const confirmDelete = confirm("¿Seguro que quieres eliminar este usuario?");

      if (!confirmDelete) return;

      try {
        await deleteUser(id);

        await onUserDeleted?.();
      } catch (error) {
        console.error(error.message);
      }
    }
  });
}

export default handlerUserActions;
