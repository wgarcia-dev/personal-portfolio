import skillsBuildImage from "../assets/certificates/Certificado de finalización _ SkillsBuild.png";
import skillsBuildPdf from "../assets/certificates/Certificado de finalización _ SkillsBuild.pdf?url";
import tokyoImage from "../assets/certificates/Certificate.png";
import tokyoPdf from "../assets/certificates/Certificate.pdf?url";
import pythonImage from "../assets/certificates/certificado-python-intermedio.png";
import pythonPdf from "../assets/certificates/certificado-python-intermedio.pdf?url";
import unemiImage from "../assets/certificates/certificado-finalizacion.png";
import unemiPdf from "../assets/certificates/certificado-finalizacion.pdf?url";

export const certificates = [
  {
    id: "skillsbuild-prompts",
    title: "Retos de la IA ¿cómo mejorar los prompts?",
    issuer: "IBM SkillsBuild",
    date: "2026-10-14",
    image: skillsBuildImage,
    documentUrl: skillsBuildPdf,
  },
  {
    id: "gci-world",
    title: "GCI World April 2026",
    issuer: "Universidad de Tokio, Laboratorio Matsuo-Iwasawa",
    date: "2026-08-31",
    image: tokyoImage,
    documentUrl: tokyoPdf,
  },
  {
    id: "intermediate-python",
    title: "Intermediate Python",
    issuer: "DataCamp",
    date: "2026-08-29",
    image: pythonImage,
    documentUrl: pythonPdf,
  },
  {
    id: "unemi-atencion-a-usuarios",
    title: "Atención a usuarios con enfoque a la calidad e innovación tecnológica",
    issuer: "Universidad Estatal de Milagro (UNEMI)",
    date: "2026-06-17",
    image: unemiImage,
    documentUrl: unemiPdf,
  },
];
