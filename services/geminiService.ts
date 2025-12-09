import { GoogleGenAI } from "@google/genai";
import { CVData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateProfessionalSummary = async (data: Omit<CVData, 'generatedSummary'>): Promise<string> => {
  try {
    const prompt = `
      Actúa como una experta consejera de carrera especializada en ayudar a mujeres jóvenes a ingresar al mercado laboral.
      
      Basado en la siguiente información de una candidata:
      - Nombre: ${data.fullName}
      - Educación: ${data.education}
      - Experiencia: ${data.experience}
      - Habilidades: ${data.skills}
      
      Escribe un "Resumen Profesional" o "Perfil Profesional" persuasivo, profesional y empoderador (máximo 80 palabras) en primera persona. 
      El tono debe ser seguro, competente y listo para nuevos desafíos.
      No incluyas saludos, solo el texto del perfil.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No se pudo generar el resumen. Intenta nuevamente.";
  } catch (error) {
    console.error("Error generating CV summary:", error);
    throw new Error("Hubo un problema al conectar con la IA.");
  }
};
