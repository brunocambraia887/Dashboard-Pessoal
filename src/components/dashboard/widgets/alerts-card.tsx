import { CardWrapper, CardHeader, CardBody } from '../shared/card-wrapper'

const ALERTS = [
  { text: 'Vagas.com aguarda contrapartida de custo', sub: 'Gmail · urgente', cls: 'border-l-[#CC3333]' },
  { text: 'ARIA Group — Fernando prometeu retorno (13/mai)', sub: 'Verificar resposta', cls: 'border-l-[#CC3333]' },
  { text: 'Post quarta 20/05 sem conteúdo definido', sub: 'Calendário editorial', cls: 'border-l-[#CC8800]' },
  { text: 'Proposta Ogea enviada em 18/05', sub: 'Aguardar aceite', cls: 'border-l-dash-accent2' },
]

export function AlertsCard() {
  return (
    <CardWrapper>
      <CardHeader icon="🔔" iconBg="#F5EED8" title="Alertas" />
      <CardBody>
        <div className="flex flex-col gap-[5px]">
          {ALERTS.map((a, i) => (
            <div
              key={i}
              className="flex items-start gap-2.5 px-3 py-[9px] rounded-[8px] bg-dash-bg border-l-[3px]"
              style={{ borderLeftColor: a.cls.replace('border-l-', '') }}
            >
              <div>
                <div className="text-[12px] text-dash-text leading-[1.4]">{a.text}</div>
                <div className="text-[10px] text-dash-text3 mt-[2px]">{a.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </CardWrapper>
  )
}
