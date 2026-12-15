import { initApp } from "./app.js";
import { initCreateModal } from "./ui/modal-create.js";
import handlerCreateForm from "./handlers/form-create-user.js";
import handlerUserActions from "./handlers/user-actions.js";

initApp();
initCreateModal();
handlerCreateForm(initApp);
handlerUserActions(initApp);
