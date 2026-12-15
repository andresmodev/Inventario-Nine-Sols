const API_URL = "http://localhost:3000/api/users/";

export async function getUsers() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(
        `Fallas al obtener los usuarios, código ${response.status} - ${response.statusText}`,
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error en la respuesta:", error.message);
    throw error;
  }
}

export async function createUser(userData) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`Fallas al obtener el nuevo usuario: ${response.status}`);
    }

    const newUser = await response.json();
    return newUser;
  } catch (error) {
    console.error("Error al realizar la petición POST:", error.message);
    throw error;
  }
}

export async function deleteUser(id) {
  try {
    if (!id) {
      console.log("No hay un ID válido para la operación.");
      return;
    }

    const response = await fetch(`${API_URL}${id}`, { method: "DELETE" });

    if (!response.ok) {
      throw new Error(`Usuario no encontrado o problemas con el servidor: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("No se pudo eliminar el usuario:", error.message);
    throw error;
  }
}
