import "server-only";
import nodemailer from "nodemailer";

type Pedido = {
  tipo: string;
  nome: string;
  email: string;
  telefone: string;
  entidade: string;
  mensagem: string;
};

const DESTINO = process.env.PEDIDOS_EMAIL_DESTINO || "espalha@espalhaideias.pt";

const ASSUNTOS: Record<string, string> = {
  contacto: "Pedido de contacto",
  formacao: "Pedido de formação",
  recrutamento: "Candidatura de recrutamento",
};

/**
 * Avisa por e-mail que chegou um pedido. Precisa de SMTP_USER e SMTP_PASS;
 * sem eles não envia nada. Uma falha aqui não afeta o visitante: o pedido já
 * ficou gravado e vê-se em /admin/pedidos.
 */
export async function avisarPedido(pedido: Pedido): Promise<void> {
  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.warn("Aviso de pedido não enviado: faltam SMTP_USER e SMTP_PASS.");
    return;
  }

  const port = Number(process.env.SMTP_PORT) || 465;
  const assunto = ASSUNTOS[pedido.tipo] ?? "Pedido";

  try {
    const transporte = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.hostinger.com",
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 8000,
      socketTimeout: 8000,
    });

    await transporte.sendMail({
      from: { name: "Site Via Educação", address: SMTP_USER },
      to: DESTINO,
      replyTo: { name: pedido.nome, address: pedido.email },
      subject: `${assunto} — ${pedido.nome}`,
      text: [
        `${assunto} enviado pelo site viaeducacao.pt.`,
        "",
        `Nome: ${pedido.nome}`,
        `E-mail: ${pedido.email}`,
        `Telefone: ${pedido.telefone || "—"}`,
        `Entidade: ${pedido.entidade || "—"}`,
        "",
        pedido.mensagem || "(sem mensagem)",
      ].join("\n"),
    });
  } catch (erro) {
    console.error("Aviso de pedido não enviado:", erro);
  }
}
