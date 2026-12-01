import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copyright,
  Download,
  FileText,
  Lock,
  Mail,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { formatDatePtBR } from '../../utils/formatters';

export type PrivacySubTab = 'politica' | 'titular' | 'direitos';

export const PrivacyLegalView: React.FC<{ initialTab?: PrivacySubTab }> = ({
  initialTab = 'politica',
}) => {
  const {
    churchInfo,
    authUser,
    userProfile,
    lgpdConsentAt,
    acceptLgpdPolicy,
    exportMyPersonalData,
    clearLocalBrowserData,
    deleteMyAccountAndData,
  } = useChurch();

  const [subTab, setSubTab] = useState<PrivacySubTab>(initialTab);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [confirmPhrase, setConfirmPhrase] = useState('');
  const [busyAction, setBusyAction] = useState<'export' | 'delete' | 'consent' | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const formattedConsentDate = lgpdConsentAt
    ? formatDatePtBR(lgpdConsentAt.slice(0, 10))
    : null;

  const handleAccept = async () => {
    setBusyAction('consent');
    try {
      await acceptLgpdPolicy();
    } finally {
      setBusyAction(null);
    }
  };

  const handleExport = async () => {
    setBusyAction('export');
    try {
      await exportMyPersonalData();
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteAccount = async () => {
    setBusyAction('delete');
    setFeedbackMsg(null);
    try {
      const result = await deleteMyAccountAndData();
      setFeedbackMsg(result.message);
      if (result.ok) {
        setConfirmDeleteOpen(false);
        setConfirmPhrase('');
      }
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--nj-border)] pb-6">
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-widest uppercase text-[var(--nj-accent-text)]">
            LGPD (Lei nº 13.709/2018) & Propriedade Intelectual
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[var(--nj-ink)] sm:text-4xl">
            Privacidade, Dados e Direitos Autorais
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--nj-ink-muted)]">
            Transparência total sobre como a {churchInfo.displayName} protege seus dados pessoais e resguarda os direitos autorais do NJ App.
          </p>
        </div>

        <div className="nj-tabs">
          {(
            [
              { id: 'politica', label: 'Política LGPD' },
              { id: 'titular', label: 'Meus Dados' },
              { id: 'direitos', label: 'Direitos Autorais' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`rounded-md px-3.5 py-2 text-xs font-medium ${
                subTab === t.id ? 'nj-tab-active' : 'nj-tab-idle'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ABA 1: POLÍTICA DE PRIVACIDADE (LGPD) */}
      {subTab === 'politica' && (
        <div className="space-y-6">
          <section className="nj-card space-y-4 p-5 sm:p-6">
            <div className="flex items-center gap-2.5 text-[var(--nj-accent-text)]">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-[var(--nj-ink)]">
                1. Controlador de Dados e Encarregado (DPO)
              </h2>
            </div>
            <div className="space-y-1.5 text-sm leading-relaxed text-[var(--nj-ink-muted)]">
              <p>
                <strong className="text-[var(--nj-ink)]">Controlador:</strong> {churchInfo.officialName} ({churchInfo.displayName}).
              </p>
              <p>
                <strong className="text-[var(--nj-ink)]">Endereço:</strong> {churchInfo.address}, {churchInfo.neighborhood}, {churchInfo.cityState} — CEP {churchInfo.cep}.
              </p>
              <p>
                <strong className="text-[var(--nj-ink)]">Canal de Privacidade / Encarregado (DPO):</strong>{' '}
                <a
                  href={`mailto:${churchInfo.email}`}
                  className="font-medium text-[var(--nj-accent-text)] underline"
                >
                  {churchInfo.email}
                </a>{' '}
                · Tel.: {churchInfo.phonePrimary}.
              </p>
            </div>
          </section>

          <section className="nj-card space-y-4 p-5 sm:p-6">
            <div className="flex items-center gap-2.5 text-[var(--nj-accent-text)]">
              <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-[var(--nj-ink)]">
                2. Quais dados coletamos e por quê
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {[
                {
                  title: 'Conta de Membro / Voluntário',
                  data: 'Nome, e-mail e ministérios vinculados.',
                  purpose:
                    'Autenticação segura, acesso exclusivo às escalas do próprio ministério e sincronização de preferências.',
                  access: 'Apenas o próprio titular e a administração pastoral/superadmin.',
                },
                {
                  title: 'Inscrições em Eventos',
                  data: 'Nome completo, telefone/WhatsApp, e-mail e observações.',
                  purpose: 'Organização de vagas, acolhimento e comunicação do evento inscrito.',
                  access: 'Restrito ao próprio inscrito e à liderança responsável pelo evento.',
                },
                {
                  title: 'Pedidos de Oração',
                  data: 'Motivo de oração e nome (opcional em pedidos anônimos).',
                  purpose: 'Intercessão comunitária (quando autorizado) ou cuidado pastoral sigiloso.',
                  access:
                    'Pedidos restritos/anônimos ficam bloqueados no banco de dados e visíveis somente à equipe pastoral.',
                },
                {
                  title: 'Anotações Pessoais e Preferências',
                  data: 'Anotações de sermões, lembretes, plano bíblico e tema visual.',
                  purpose: 'Uso pessoal no aplicativo e funcionamento offline (PWA).',
                  access: 'Anotações de sermões são estritamente privadas ao próprio titular.',
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-[var(--nj-border)] bg-[var(--nj-surface-alt)] p-4"
                >
                  <h3 className="text-sm font-semibold text-[var(--nj-ink)]">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-[var(--nj-ink-muted)]">
                    <strong className="text-[var(--nj-ink)]">Dados:</strong> {item.data}
                  </p>
                  <p className="mt-1 text-xs text-[var(--nj-ink-muted)]">
                    <strong className="text-[var(--nj-ink)]">Finalidade:</strong> {item.purpose}
                  </p>
                  <p className="mt-1 text-xs text-[var(--nj-accent-text)]">
                    <strong>Quem acessa:</strong> {item.access}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="nj-card space-y-3 p-5 sm:p-6">
            <div className="flex items-center gap-2.5 text-[var(--nj-accent-text)]">
              <Lock className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-[var(--nj-ink)]">
                3. Armazenamento, Segurança e Cookies
              </h2>
            </div>
            <ul className="space-y-2 text-sm leading-relaxed text-[var(--nj-ink-muted)]">
              <li>
                · <strong className="text-[var(--nj-ink)]">Zero venda ou publicidade:</strong> a {churchInfo.displayName} nunca comercializa, aluga ou compartilha dados pessoais com terceiros para fins publicitários.
              </li>
              <li>
                · <strong className="text-[var(--nj-ink)]">Isolamento por ministério no banco:</strong> visitantes não têm acesso às escalas, e voluntários de um ministério não acessam dados ou escalas de outros ministérios.
              </li>
              <li>
                · <strong className="text-[var(--nj-ink)]">Armazenamento local essencial:</strong> o aplicativo grava no navegador apenas a preferência de tema claro/escuro, o registro de ciência da LGPD e o cache técnico offline do PWA — sem cookies de rastreamento de terceiros.
              </li>
              <li>
                · <strong className="text-[var(--nj-ink)]">Direitos do Titular (Art. 18 da LGPD):</strong> você pode confirmar o tratamento, exportar seus dados em JSON, revogar consentimento ou excluir sua conta diretamente na aba <strong>Meus Dados</strong>.
              </li>
            </ul>
          </section>
        </div>
      )}

      {/* ABA 2: PORTAL DO TITULAR (MEUS DADOS — ART. 18 LGPD) */}
      {subTab === 'titular' && (
        <div className="space-y-6">
          {feedbackMsg && (
            <div
              role="status"
              className="nj-status-success flex items-start gap-2.5 rounded-xl p-4 text-xs font-medium"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{feedbackMsg}</span>
            </div>
          )}

          {/* Registro de Ciência / Consentimento */}
          <section className="nj-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-widest uppercase text-[var(--nj-accent-text)]">
                Consentimento LGPD
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold text-[var(--nj-ink)]">
                {lgpdConsentAt
                  ? `Ciência registrada em ${formattedConsentDate}`
                  : 'Registrar ciência da Política de Privacidade'}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--nj-ink-muted)]">
                {authUser
                  ? `Conta conectada: ${userProfile?.email || authUser.email}. Seu registro de ciência fica vinculado à sua conta.`
                  : 'Navegando como visitante: o registro de ciência fica salvo apenas localmente neste dispositivo.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleAccept()}
              disabled={busyAction === 'consent'}
              className="nj-btn-primary shrink-0 rounded-md px-4 py-2 text-xs disabled:opacity-60"
            >
              {lgpdConsentAt ? 'Atualizar ciência LGPD' : 'Concordo com a Política LGPD'}
            </button>
          </section>

          {/* Portabilidade e Limpeza */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <section className="nj-card flex flex-col justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--nj-accent-text)]">
                  Art. 18, II e V · Acesso e Portabilidade
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-[var(--nj-ink)]">
                  Exportar meus dados pessoais
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--nj-ink-muted)]">
                  Baixe um arquivo JSON com seu perfil, preferências, anotações de sermões, inscrições em eventos e pedidos de oração vinculados à sua conta.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleExport()}
                disabled={!authUser || busyAction === 'export'}
                className="nj-btn-secondary inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {busyAction === 'export'
                  ? 'Preparando arquivo...'
                  : authUser
                    ? 'Baixar meus dados (JSON)'
                    : 'Entre na conta para exportar'}
              </button>
            </section>

            <section className="nj-card flex flex-col justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--nj-accent-text)]">
                  Armazenamento Local
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-[var(--nj-ink)]">
                  Limpar dados deste dispositivo
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--nj-ink-muted)]">
                  Apaga imediatamente as preferências locais salvas neste navegador (tema visual e registro local de consentimento).
                </p>
              </div>
              <button
                type="button"
                onClick={clearLocalBrowserData}
                className="nj-btn-secondary inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Limpar preferências locais
              </button>
            </section>
          </div>

          {/* Exclusão Definitiva de Conta e Dados (Art. 18, VI) */}
          <section className="nj-card space-y-4 border-red-500/30 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wider uppercase text-red-600">
                  Art. 18, VI da LGPD · Eliminação de Dados
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[var(--nj-ink)]">
                  Excluir minha conta e todos os meus dados
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--nj-ink-muted)]">
                  Esta ação remove permanentemente do banco de dados o seu perfil, suas anotações pessoais de sermões, suas inscrições em eventos, seus pedidos de oração vinculados à conta e encerra seu acesso.
                </p>
              </div>
            </div>

            {!confirmDeleteOpen ? (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteOpen(true)}
                  className="inline-flex items-center gap-2 rounded-md border border-red-600/40 bg-red-600/10 px-4 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-600/20"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Solicitar exclusão definitiva
                </button>
                <a
                  href={`mailto:${churchInfo.email}?subject=Solicita%C3%A7%C3%A3o%20LGPD%20-%20Nova%20Jerusal%C3%A9m%20Sampaio`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--nj-accent-text)] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Ou falar com a secretaria ({churchInfo.email})
                </a>
              </div>
            ) : (
              <div className="space-y-3 rounded-xl border border-red-500/30 bg-red-500/5 p-4">
                <p className="text-xs font-medium text-[var(--nj-ink)]">
                  Para confirmar a exclusão definitiva, digite <strong className="font-mono">EXCLUIR</strong> abaixo:
                </p>
                <input
                  type="text"
                  value={confirmPhrase}
                  onChange={(e) => setConfirmPhrase(e.target.value)}
                  placeholder="Digite EXCLUIR"
                  className="nj-input max-w-xs"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmDeleteOpen(false);
                      setConfirmPhrase('');
                    }}
                    className="nj-btn-secondary rounded-md px-3.5 py-2 text-xs"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    disabled={confirmPhrase.trim().toUpperCase() !== 'EXCLUIR' || busyAction === 'delete'}
                    onClick={() => void handleDeleteAccount()}
                    className="rounded-md bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {busyAction === 'delete' ? 'Excluindo dados...' : 'Confirmar exclusão definitiva'}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ABA 3: TERMOS DE USO E DIREITOS AUTORAIS */}
      {subTab === 'direitos' && (
        <div className="space-y-6">
          <section className="nj-card space-y-4 p-5 sm:p-6">
            <div className="flex items-center gap-2.5 text-[var(--nj-accent-text)]">
              <Copyright className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-[var(--nj-ink)]">
                Propriedade Intelectual e Direitos Reservados
              </h2>
            </div>

            <div className="rounded-xl border border-[var(--nj-border-strong)] bg-[var(--nj-accent-soft)] p-4 text-sm font-medium text-[var(--nj-ink)]">
              © 2026 {churchInfo.officialName} ({churchInfo.displayName}). Todos os direitos reservados.
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[var(--nj-ink-muted)]">
              <p>
                O aplicativo <strong className="text-[var(--nj-ink)]">NJ App</strong>, incluindo sua marca, nome, logotipo, identidade visual, layout, estrutura de navegação, código-fonte, textos institucionais, lições da EBD Digital, materiais pastorais e conteúdos oficiais do <strong className="text-[var(--nj-ink)]">Min. Nova Jerusalém</strong>, é de propriedade exclusiva da <strong className="text-[var(--nj-ink)]">{churchInfo.officialName} ({churchInfo.displayName})</strong>.
              </p>
              <p>
                Todo o software e seu conteúdo são protegidos pela legislação brasileira de direitos autorais (<strong className="text-[var(--nj-ink)]">Lei nº 9.610/1998</strong>) e de proteção de programas de computador (<strong className="text-[var(--nj-ink)]">Lei nº 9.609/1998</strong>), bem como tratados internacionais aplicáveis.
              </p>
            </div>

            <div className="rounded-xl border border-[var(--nj-border)] bg-[var(--nj-surface-alt)] p-4">
              <h3 className="text-sm font-semibold text-[var(--nj-ink)]">
                O que é expressamente proibido sem autorização prévia por escrito:
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--nj-ink-muted)]">
                <li>· Copiar, clonar, duplicar, redistribuir ou publicar total ou parcialmente o aplicativo ou seu código-fonte;</li>
                <li>· Realizar engenharia reversa, descompilação ou criação de aplicativos derivados baseados no NJ App;</li>
                <li>· Reproduzir a marca “Nova Jerusalém Sampaio”, “NJ App”, brasões, artes oficiais ou lições da EBD para uso comercial ou em plataformas de terceiros;</li>
                <li>· Coletar dados de membros, voluntários ou conteúdos do aplicativo por meios automatizados (scraping).</li>
              </ul>
            </div>

            <p className="text-xs leading-relaxed text-[var(--nj-ink-subtle)]">
              O uso do aplicativo é concedido de forma pessoal, gratuita e intransferível aos membros, voluntários e visitantes da {churchInfo.displayName} exclusivamente para acompanhamento das atividades da igreja. Dúvidas ou solicitações de autorização formal devem ser enviadas para{' '}
              <a
                href={`mailto:${churchInfo.email}`}
                className="font-medium text-[var(--nj-accent-text)] underline"
              >
                {churchInfo.email}
              </a>
              .
            </p>
          </section>
        </div>
      )}
    </div>
  );
};
