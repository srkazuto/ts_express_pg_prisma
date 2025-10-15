import Swal from "sweetalert2";

// 🔹 Alerta para confirmar logout
export const confirmLogout = async (): Promise<boolean> => {
  const result = await Swal.fire({
    title: "Cerrar sesión",
    text: "¿Estás seguro que quieres cerrar sesión?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085ff",
    confirmButtonText: "Sí, cerrar",
    cancelButtonText: "Cancelar",
    background: "#fefefe",
  });

  return result.isConfirmed;
};

// 🔹 Alerta para confirmar eliminación
export const confirmDelete = async (productName: string): Promise<boolean> => {
  const result = await Swal.fire({
    title: "¿Eliminar producto?",
    text: `Vas a eliminar "${productName}". Esta acción no se puede deshacer.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085ff",
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
    background: "#fefefe",
  });

  return result.isConfirmed;
};

// 🔹 Alerta de éxito después de eliminar
export const deletedAlert = (productName: string) => {
  Swal.fire({
    title: "Eliminado",
    text: `El producto "${productName}" fue eliminado correctamente.`,
    icon: "success",
    confirmButtonColor: "#16a34a",
    timer: 1800,
    showConfirmButton: false,
  });
};
