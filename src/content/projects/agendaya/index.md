---
name: AgendaYa
tagline: Reservas en línea para negocios de servicios
summary: >-
  Sistema de citas en línea para barberías, estéticas, consultorios, spas y
  profesionales independientes. Tus clientes agendan desde un enlace o código
  QR sin crear cuenta, con disponibilidad en tiempo real y correos automáticos
  de confirmación, recordatorio y cancelación.
status: disponible
url: https://agendaya.branforgedev.com
accent: '#4F46E5'
accentHover: '#4338CA'
accentSoft: '#EEF2FF'
logo: /logos/agendaya.svg
order: 3
ctaLabel: Probar el demo
ctaUrl: https://agendaya.branforgedev.com/agendar/barberia-demo
highlights:
  - title: Reserva sin fricción
    text: El cliente agenda en segundos sin crear cuentas, contraseñas ni instalar apps.
  - title: Cero dobles citas
    text: La exclusión de empalmes se garantiza en la base de datos, aunque dos clientes reserven a la vez.
  - title: Disponibilidad en vivo
    text: Los horarios ocupados desaparecen al instante para todos los que tengan la página abierta.
  - title: Correos automáticos
    text: Confirmación, recordatorio ~24 h antes y avisos de cancelación, sin mover un dedo.
  - title: Datos protegidos
    text: La vista pública usa una tabla espejo sin datos personales; cada negocio ve solo su información.
screenshots:
  - src: ./cliente/01-elegir-servicio-1440x900.png
    alt: Página pública para elegir servicio
    caption: Página pública del negocio — el cliente elige el servicio
    device: desktop
  - src: ./cliente/02-fecha-y-hora-1440x900.png
    alt: Elección de fecha y horario
    caption: Fecha y horario disponible en vivo
    device: desktop
  - src: ./cliente/04-cita-confirmada-1440x900.png
    alt: Cita confirmada
    caption: Confirmación inmediata con enlace único de cancelación
    device: desktop
  - src: ./cliente/05-cancelar-cita-1440x900.png
    alt: Cancelación por enlace único
    caption: El cliente cancela desde su enlace y libera el horario
    device: desktop
  - src: ./negocio/01-inicio-1440x900.png
    alt: Página de inicio de AgendaYa
    caption: Página de presentación del sistema
    device: desktop
  - src: ./negocio/02-planes-1440x900.png
    alt: Plan y precio de AgendaYa
    caption: Plan y precio
    device: desktop
  - src: ./negocio/04-panel-1440x900.png
    alt: Panel principal del negocio
    caption: Panel con métricas, enlace público y código QR
    device: desktop
  - src: ./negocio/04b-panel-calendario-1440x900.png
    alt: Calendario mensual de citas
    caption: Calendario mensual con días con citas marcados
    device: desktop
  - src: ./negocio/05-configuracion-1440x900.png
    alt: Configuración del negocio
    caption: Configuración de negocio, servicios y horarios
    device: desktop
  - src: ./cliente/02-fecha-y-hora-390x844.png
    alt: Elegir horario en celular
    caption: Elegir horario
    device: mobile
  - src: ./cliente/04-cita-confirmada-390x844.png
    alt: Cita confirmada en celular
    caption: Cita confirmada
    device: mobile
  - src: ./negocio/04-panel-390x844.png
    alt: Panel en celular
    caption: Panel del negocio
    device: mobile
  - src: ./negocio/04b-panel-calendario-390x844.png
    alt: Calendario en celular
    caption: Calendario de citas
    device: mobile
features:
  - group: Reserva del cliente
    items:
      - 'Página pública por negocio (/agendar/slug) con enlace directo o código QR'
      - 'Reserva en 3 pasos: servicio, fecha y hora, datos de contacto'
      - Servicios con descripción, duración y precio
      - Horarios ocupados desaparecen en tiempo real
      - Sin cuentas ni contraseñas para el cliente
  - group: Correos automáticos
    items:
      - Confirmación inmediata con resumen de la cita
      - Recordatorio ~24 horas antes de la cita
      - 'Cancelación por enlace único: libera el horario y avisa al negocio'
      - Aviso al cliente cuando el negocio cancela
  - group: Panel del negocio
    items:
      - 'Indicadores: citas de hoy, próximas y canceladas del mes'
      - Enlace público copiable y QR descargable en PNG para imprimir o compartir
      - Calendario mensual con días con citas marcados
      - 'Gestión del día: marcar completada, no asistió o cancelar con aviso por correo'
  - group: Configuración
    items:
      - Nombre, slug público, correo de contacto y zona horaria
      - Intervalo de horarios en minutos
      - 'Catálogo de servicios: alta, activar/desactivar, precio y duración'
      - 'Horarios semanales: varios bloques por día o días cerrados'
  - group: Seguridad y multi-negocio
    items:
      - Anti doble cita garantizado por PostgreSQL a nivel base de datos
      - 'Anti-spam: enfriamiento por teléfono y límite de citas activas por cliente'
      - Tiempo real sin exponer datos personales de los clientes
      - Cada negocio aislado con seguridad a nivel de fila (RLS)
pricing:
  - name: AgendaYa
    price: $199 MXN / mes
    note: Sin plazos forzosos · activación por WhatsApp o transferencia
    featured: true
pricingNote: 'Incluye página pública con QR, horarios en vivo, correos automáticos, calendario y gestión de citas'
upcoming: []
seo:
  title: AgendaYa — Reservas en línea para tu negocio | Bran Forge Dev
  description: >-
    AgendaYa permite a tus clientes agendar citas en línea sin crear cuenta,
    con disponibilidad en vivo y correos automáticos. Para barberías,
    estéticas y consultorios. $199 al mes.
---
