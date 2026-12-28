import type { Material, MaterialFolderLink } from "./types";

const modules = import.meta.glob("./materials/*.ts", {
  eager: true,
}) as Record<
  string,
  {
    materialFolders?: readonly MaterialFolderLink[];
    materials: Material[];
  }
>;

export function courseMaterials(courseId: string): {
  materialFolders?: MaterialFolderLink[];
  materials: Material[];
} {
  const mod = modules[`./materials/${courseId}.ts`];
  if (!mod) return { materials: [] };
  return {
    materialFolders: mod.materialFolders ? [...mod.materialFolders] : undefined,
    materials: mod.materials,
  };
}