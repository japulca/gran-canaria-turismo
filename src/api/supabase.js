const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_KEY;

const headers = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
  "Content-Type": "application/json",
  Prefer: "return=representation",
};

// ========== USUARIOS ==========

export const getUsuarios = async () => {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/usuarios`, {
      headers,
    });
    return await response.json();
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    return [];
  }
};

export const crearUsuario = async (datos) => {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/usuarios`, {
      method: "POST",
      headers,
      body: JSON.stringify(datos),
    });
    return await response.json();
  } catch (error) {
    console.error("Error al crear usuario:", error);
    throw error;
  }
};

export const eliminarUsuario = async (id) => {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/usuarios?id=eq.${id}`,
      {
        method: "DELETE",
        headers,
      },
    );

    if (!response.ok) {
      const error = await response.json();
      console.error("❌ Error al eliminar usuario:", error);
      throw new Error(error.message || "Error al eliminar");
    }

    return { success: true };
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    throw error;
  }
};

export const actualizarUsuario = async (id, datos) => {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/usuarios?id=eq.${id}`,
      {
        method: "PATCH",
        headers,
        body: JSON.stringify(datos),
      },
    );

    if (!response.ok) {
      const error = await response.json();
      console.error("❌ Error al actualizar usuario:", error);
      throw new Error(error.message || "Error al actualizar");
    }

    return await response.json();
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    throw error;
  }
};

/* LUGARES */

export const getLugares = async () => {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/lugares`, {
      headers,
    });
    return await response.json();
  } catch (error) {
    console.error("Error al obtener los lugares:", error);
    return [];
  }
};

export const crearLugar = async (datos) => {
  console.log("🟢 crearLugar - Datos recibidos:", datos);

  try {
    // Si imagen_path es un objeto File, subirlo
    if (datos.imagen_path instanceof File) {
      console.log("📤 Subiendo archivo File...");
      const nombreArchivo = `lugar_${Date.now()}_${datos.imagen_path.name}`;
      datos.imagen_path = await subirImagen(datos.imagen_path, nombreArchivo);
      console.log("✅ Imagen subida:", datos.imagen_path);
    }

    const response = await fetch(`${SUPABASE_URL}/rest/v1/lugares`, {
      method: "POST",
      headers,
      body: JSON.stringify(datos),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("❌ Error al crear:", result);
      throw new Error(result.message || "No se pudo crear el lugar");
    }

    console.log("✅ Lugar creado:", result);
    return result;
  } catch (error) {
    console.error("🔴 Error completo:", error);
    throw error;
  }
};

export const eliminarLugar = async (id) => {
  console.log("🗑️ Eliminando lugar ID:", id);

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/lugares?id=eq.${id}`,
      {
        method: "DELETE",
        headers,
      },
    );

    console.log("📊 Status DELETE:", response.status);

    if (!response.ok) {
      const error = await response.json();
      console.error("❌ Error al eliminar:", error);
      throw new Error(error.message || "No se pudo eliminar el lugar");
    }

    console.log("✅ Lugar eliminado correctamente");
    return { success: true };
  } catch (error) {
    console.error("🔴 Error al eliminar lugar:", error);
    throw error;
  }
};

export const actualizarLugar = async (id, datos) => {
  console.log("🟡 actualizarLugar - ID:", id);
  console.log("🟡 Datos recibidos:", datos);

  try {
    // Si imagen_path es un objeto File, subirlo
    if (datos.imagen_path instanceof File) {
      console.log("📤 Subiendo nueva imagen File...");
      const nombreArchivo = `lugar_${id}_${Date.now()}_${datos.imagen_path.name}`;
      datos.imagen_path = await subirImagen(datos.imagen_path, nombreArchivo);
      console.log("✅ Nueva imagen subida:", datos.imagen_path);
    }

    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/lugares?id=eq.${id}`,
      {
        method: "PATCH",
        headers,
        body: JSON.stringify(datos),
      },
    );

    console.log("📊 Status PATCH:", response.status);

    if (!response.ok) {
      const error = await response.json();
      console.error("❌ Error al actualizar:", error);
      throw new Error(error.message || "No se pudo actualizar el lugar");
    }

    const result = await response.json();
    console.log("✅ Lugar actualizado:", result);
    return result;
  } catch (error) {
    console.error("🔴 Error al actualizar lugar:", error);
    throw error;
  }
};

export const getLugaresByUsuario = async (usuarioId) => {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/lugares?usuario_id=eq.${usuarioId}`,
      { headers },
    );
    return await response.json();
  } catch (error) {
    console.error("Error al obtener lugares:", error);
    return [];
  }
};

/* IMAGENES */

/**
 * Sube una imagen (archivo File) a Supabase Storage
 * @param {File} file - Archivo de imagen seleccionado
 * @param {string} nombreArchivo - Nombre con el que se guardará
 * @returns {string} URL pública de la imagen subida
 */
export const subirImagen = async (file, nombreArchivo) => {
  console.log("🔵 Subiendo imagen File:", file.name, file.size, "bytes");

  try {
    // Crear FormData con el archivo
    const formData = new FormData();
    formData.append("file", file, nombreArchivo);

    // Subir a Supabase Storage
    const uploadResponse = await fetch(
      `${SUPABASE_URL}/storage/v1/object/imagenes-lugares/${nombreArchivo}`,
      {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          // NO incluir Content-Type, FormData lo maneja automáticamente
        },
        body: formData,
      },
    );

    console.log("📊 Status upload:", uploadResponse.status);

    if (!uploadResponse.ok) {
      const error = await uploadResponse.json();
      console.error("❌ Error al subir:", error);
      throw new Error(error.message || "Error al subir imagen");
    }

    const urlPublica = `${SUPABASE_URL}/storage/v1/object/public/imagenes-lugares/${nombreArchivo}`;
    console.log("✅ Imagen disponible en:", urlPublica);

    return urlPublica;
  } catch (error) {
    console.error("🔴 Error al subir imagen:", error);
    throw error;
  }
};

export const eliminarImagen = async (imagenPath) => {
  try {
    if (!imagenPath) return;

    const nombreArchivo = imagenPath.split("/").pop();
    console.log("🗑️ Eliminando imagen:", nombreArchivo);

    const response = await fetch(
      `${SUPABASE_URL}/storage/v1/object/imagenes-lugares/${nombreArchivo}`,
      {
        method: "DELETE",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      },
    );

    if (response.ok) {
      console.log("✅ Imagen eliminada");
    } else {
      const error = await response.json();
      console.log("⚠️ Respuesta al eliminar:", error);
    }
  } catch (error) {
    console.error("Error al eliminar imagen:", error);
  }
};
