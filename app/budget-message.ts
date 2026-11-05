export function buildBudgetUrl(fields: Record<string, string>) {
  const lines = [
    "Olá, Kaio! Gostaria de solicitar um orçamento.",
    "",
    `Nome: ${fields.name.trim()}`,
    `Marca / empresa: ${fields.company.trim() || "Ainda não definida"}`,
    `Tipo de projeto: ${fields.project.trim()}`,
    `Prazo desejado: ${fields.deadline.trim() || "A combinar"}`,
    `Investimento previsto: ${fields.budget.trim() || "Quero orientação"}`,
    "",
    "Sobre o projeto:",
    fields.description.trim(),
  ];
  return `https://wa.me/5511956765097?text=${encodeURIComponent(lines.join("\n"))}`;
}
