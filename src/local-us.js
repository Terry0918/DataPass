'use strict';
// US drafts have independent disclosures. Do not inherit EU legal bases or GDPR remedies.
const usKeys={
 B01:['运营主体 产品 版本日期 隐私联系','美国范围','数据类别 来源 收集示例','目的 对应数据 敏感信息用途','接收方 商业披露明细','出售共享明细 未成年情况','保留期限 删除方式','州法权利 申诉渠道','请求途径 身份核实 代理流程','退出链接 偏好信号 敏感限制','通知入口 无障碍联系','主动提供 自动采集与记录 公开范围与第三方','追踪说明与设置 权限用途与关闭','适用年龄与地区 未成年人处理安排 对外安全说明','账户关闭方式 备份与清理时间 历史版本入口'],
 B02:['运营主体 产品 客户类型 服务内容 经营者信息 版本日期','成立方式 确认方式 交付条件','客服渠道 权限约定','费用 续订与取消','客服渠道 售后规则','许可范围及期间','隐私政策链接','申诉渠道 退出安排','变更原因 提前通知方式 变更救济','客服渠道 法律及争议解决'],
 B03:['运营主体 数据类别 敏感信息类别','目的 出售共享明细 保留期限','必要项目 拒绝后果','隐私政策链接 退出链接 隐私联系']
};
edition('us-en','B01','US privacy policy',`
Who we are|【Business】 operates 【product】. Last updated on 【date】. Contact us at 【privacy contact】.
Scope|This policy applies to 【services, locations and residents covered】. The sections on state rights apply where the relevant law covers our activities and your information.
What we collect|In the past 12 months, we have collected 【categories, including applicable California statutory and sensitive categories】 from 【categories of sources】. Examples for each category are 【examples】.
How we use information|We use information for 【purposes】. Each purpose relates to 【categories by purpose】. Our use and disclosure of sensitive information are described here — 【purposes, limits and exceptions】.
Who receives information|We provide information to 【recipient categories】. For each category disclosed for a business purpose in the past 12 months, the recipients and purposes are 【details or none】.
Sales and sharing|For the past 12 months, the categories we sold or shared, categories of third parties and purposes are 【details by category or none】. Our knowledge of sales or sharing involving consumers under 16 and applicable safeguards — 【details】.
How long we keep it|For each category our retention period or criteria are 【retention by category】. We then apply 【deletion or deidentification process】.
Your choices and rights|Depending on your state, you may have the right to know, access, obtain a copy, correct or delete information, opt out of sale, sharing or targeted advertising, or limit certain uses of sensitive information. Rights and exceptions in your state — 【state details】. We will not discriminate against you for exercising applicable rights. If available, appeal a decision through 【appeal process】.
Submitting a request|Use 【request methods and links】. Verification depends on the request and is described here — 【verification process】. An authorized agent may act as described in 【agent procedure】.
Privacy controls|Manage sale and sharing choices at 【opt-out link or explanation】. We process recognized preference signals as follows — 【signals, effects and confirmation】. Applicable limits on sensitive information and how to exercise them — 【link or explanation】.
Updates and accessibility|We notify you of changes through 【notice method】. For another format or assistance contact 【accessibility contact】.
Sources and public activity|You provide 【information submitted】. We record 【device and usage information】 automatically. Public content visibility and third-party services — 【details】.
Tracking and permissions|For cookies, analytics, advertising and controls, see 【tracking and privacy settings】. Device permissions, when requested and how to disable them — 【permission details】.
Children and security|This service is intended for 【ages and locations】. How we handle minors’ information and how parents can contact us — 【arrangements for minors】. We use 【public description of safeguards】 to help protect your information.
Closing an account|Request closure or deletion through 【account controls】. Timelines for active systems, backups and legally retained records — 【cleanup schedule】. Previous policies are available via 【archive】.`,usKeys.B01);
edition('us-en','B02','US terms of service',`
Our service|【Business】 provides 【product】 to 【customer group】. The service includes 【description】. Our address, registration details and contact information are 【business details】. Effective date — 【date】.
Orders|Review, correct and save your order before submitting it. The agreement takes effect when 【acceptance event】. We send confirmation via 【method】. Timing, delivery area and technical requirements — 【delivery terms】.
Accounts|Keep your login information safe. Do not impersonate anyone, interfere with the service or violate others’ rights. Report unauthorized use to 【support】. Administrator and employee permissions — 【limits】.
Charges and renewals|Price, currency, taxes, fees, billing schedule and payment terms — 【charges】. Trial conversion, recurring charges, renewal notices and how to cancel — 【subscription details】. We obtain separate authorization where required.
Returns and remedies|Contact 【support】 about returns, cancellation, repairs, replacement or refunds. Applicable windows, steps, warranty terms and exceptions — 【return and warranty terms】. Your nonwaivable rights remain in effect.
Your content|You keep your rights in your content. You allow only the use needed to provide the service within 【scope and duration】. Other uses require a separate basis.
Privacy|See 【privacy policy link】. Optional marketing and tracking controls are separate from acceptance of these terms.
Suspension and termination|For a serious violation or urgent risk, we may limit access as necessary and explain why. Review process — 【appeal channel】. Account closure, exports, unused fees and deletion — 【exit arrangements】.
Changes and liability|We may update these terms for 【reasons】 with 【advance notice】. If changes materially disadvantage you, you have 【options and cancellation rights】. We do not exclude any liability that the law does not allow us to exclude.
Questions and disputes|Contact 【support】. Applicable law and dispute process — 【terms and state exceptions】. These provisions do not waive mandatory consumer rights.`,usKeys.B02);
edition('us-en','B03','US notice at collection',`
Before you submit|【Business】 collects 【categories of personal information】. Sensitive personal information, if any — 【categories or none】.
Use and retention|For each category, our business or commercial purposes are 【purposes by category】. Whether each category is sold or shared — 【sales and sharing by category】. Our retention period or criteria for each category — 【retention】.
Your enquiry|We need 【required fields】 to respond. Without them, 【consequence】. Marketing choices are separate. Please omit unrelated sensitive information.
Learn more|Read 【privacy policy link】. For applicable sale or sharing opt-outs, see 【link or explanation】. Contact 【privacy contact】.`,usKeys.B03);
edition('us-es','B01','Política de privacidad para Estados Unidos',`
Quiénes somos|【Empresa】 opera 【producto】. Última actualización — 【fecha】. Contacto — 【contacto de privacidad】.
Alcance|Esta política se aplica a 【servicios, lugares y residentes cubiertos】. Los derechos estatales se aplican cuando la ley correspondiente cubre nuestras actividades y su información.
Información recopilada|En los últimos 12 meses hemos recopilado 【categorías, incluidas las legales de California y las sensibles, cuando proceda】 de 【categorías de fuentes】. Ejemplos por categoría — 【ejemplos】.
Cómo usamos la información|La usamos para 【finalidades】. A cada finalidad corresponden 【categorías de datos por finalidad】. Uso y divulgación de información sensible — 【fines, límites y excepciones】.
Destinatarios|Facilitamos información a 【categorías de destinatarios】. Para cada categoría divulgada con un fin empresarial en los últimos 12 meses, los destinatarios y las finalidades son 【detalles o ninguna divulgación】.
Venta e intercambio|En los últimos 12 meses, las categorías que vendimos o compartimos, los terceros y las finalidades son 【detalles por categoría o ninguna】. Información que tenemos sobre ventas o intercambios de datos de menores de 16 años y las medidas aplicables — 【detalles】.
Conservación|Nuestro plazo o criterios de conservación por categoría son 【plazos】. Después aplicamos 【procedimiento de eliminación o desidentificación】.
Sus derechos|Según su estado, puede tener derecho a conocer, consultar, obtener una copia, corregir o eliminar información, rechazar la venta, el intercambio o la publicidad dirigida, o limitar ciertos usos de información sensible. Derechos y excepciones — 【detalles estatales】. No le discriminaremos por ejercer sus derechos. Si procede, puede apelar mediante 【procedimiento】.
Solicitudes|Use 【métodos y enlaces】. La verificación depende de la solicitud — 【proceso de verificación】. Un agente autorizado puede actuar según 【procedimiento】.
Controles|Gestione sus opciones de venta e intercambio en 【enlace o explicación】. Tratamos las señales de preferencia reconocidas del siguiente modo — 【señales, efectos y confirmación】. Límites aplicables al uso de información sensible — 【enlace o explicación】.
Cambios y accesibilidad|Notificamos los cambios mediante 【medio】. Para recibir otro formato o asistencia, contacte con 【contacto de accesibilidad】.
Fuentes y actividad pública|Usted facilita 【información enviada】. Registramos automáticamente 【datos técnicos y de uso】. Visibilidad del contenido público y servicios de terceros — 【detalles】.
Seguimiento y permisos|Cookies, análisis, publicidad y controles — 【aviso y ajustes】. Permisos, momento de la solicitud y desactivación — 【detalles】.
Menores y seguridad|El servicio se dirige a 【edades y lugares】. Datos de menores y contacto para familias — 【medidas】. Protegemos la información mediante 【medidas generales】.
Cierre de cuenta|Solicite el cierre o la eliminación mediante 【procedimiento】. Plazos para sistemas activos, copias de seguridad y conservación legal — 【calendario】. Políticas anteriores — 【archivo】.`,usKeys.B01);
edition('us-es','B02','Condiciones del servicio para Estados Unidos',`
Servicio|【Empresa】 ofrece 【producto】 a 【clientes】. El servicio incluye 【descripción】. Dirección, registro y contacto — 【datos de la empresa】. Fecha de vigencia — 【fecha】.
Pedidos|Revise, corrija y guarde su pedido antes de enviarlo. El contrato entra en vigor cuando 【momento de aceptación】. Enviamos la confirmación por 【medio】. Plazos, zona y requisitos técnicos — 【condiciones】.
Cuentas|Proteja sus credenciales. No suplante identidades, interfiera en el servicio ni vulnere derechos ajenos. Comunique el uso no autorizado a 【soporte】. Permisos de administradores y empleados — 【límites】.
Cargos y renovaciones|Precio, moneda, impuestos, cargos, calendario y pago — 【tarifas】. Conversión del periodo de prueba, cobros recurrentes, avisos de renovación y cancelación — 【suscripción】. Solicitamos autorización aparte cuando corresponda.
Devoluciones y garantías|Contacte con 【soporte】 para devoluciones, cancelación, reparación, sustitución o reembolso. Plazos, pasos, garantías y excepciones — 【condiciones】. Se mantienen sus derechos irrenunciables.
Su contenido|Usted conserva sus derechos. Solo autoriza el uso necesario para prestar el servicio dentro de 【alcance y plazo】. Los demás usos requieren otro fundamento.
Privacidad|Consulte 【política de privacidad】. Las opciones de marketing y seguimiento son independientes de la aceptación de estas condiciones.
Suspensión y terminación|En caso de incumplimiento grave o riesgo urgente, podemos limitar el acceso en la medida necesaria y explicar el motivo. Revisión — 【vía de recurso】. Cierre, exportación, saldos y eliminación — 【procedimiento】.
Cambios y responsabilidad|Podemos actualizar las condiciones por 【motivos】 con 【aviso previo】. Ante cambios sustanciales desfavorables dispone de 【opciones y derechos de cancelación】. No excluimos responsabilidades que la ley no permita excluir.
Consultas y controversias|Contacte con 【soporte】. Legislación aplicable y solución de controversias — 【condiciones y excepciones estatales】. Se mantienen los derechos imperativos del consumidor.`,usKeys.B02);
edition('us-es','B03','Aviso de recopilación para Estados Unidos',`
Antes de enviar|【Empresa】 recopila 【categorías de información personal】. Información personal sensible — 【categorías o ninguna】.
Uso y conservación|Las finalidades empresariales o comerciales por categoría son 【finalidades】. Venta o intercambio por categoría — 【detalles】. Plazo o criterios de conservación de cada categoría — 【plazos】.
Su consulta|Necesitamos 【campos obligatorios】 para responder. Si faltan, 【consecuencia】. La publicidad se elige por separado. No incluya datos sensibles ajenos a su consulta.
Más información|Consulte 【política de privacidad】. Para rechazar la venta o el intercambio, cuando proceda, visite 【enlace o explicación】. Contacto — 【contacto de privacidad】.`,usKeys.B03);
