import {
  Baby,
  Building2,
  CalendarHeart,
  HandHeart,
  HeartHandshake,
  Lightbulb,
  Megaphone,
  School,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { assetUrl } from '../utils/assets'

export const actionLines = [
  {
    icon: Baby,
    title: 'Educación vial infantil',
    text: 'Propuestas educativas para acercar la movilidad segura a la infancia con un lenguaje claro, cercano y adaptado.',
  },
  {
    icon: Megaphone,
    title: 'Talleres de sensibilización',
    text: 'Espacios participativos para reflexionar sobre prevención, convivencia y responsabilidad en la vía pública.',
  },
  {
    icon: Sparkles,
    title: 'Actividades educativas',
    text: 'Experiencias que transforman conceptos de seguridad vial en aprendizajes comprensibles y significativos.',
  },
  {
    icon: CalendarHeart,
    title: 'Jornadas de prevención',
    text: 'Encuentros de carácter educativo y social que ponen la prevención en el centro de la conversación.',
  },
  {
    icon: School,
    title: 'Colaboración con centros',
    text: 'Proyectos coordinados con la comunidad educativa para integrar la educación vial en sus iniciativas.',
  },
  {
    icon: Lightbulb,
    title: 'Concienciación ciudadana',
    text: 'Acciones dirigidas a promover una movilidad más respetuosa, segura y consciente en la sociedad.',
  },
]

export const methodology = [
  {
    number: '01',
    title: 'Aprender haciendo',
    text: 'Planteamos experiencias prácticas que ayudan a comprender cómo nuestras decisiones influyen en la seguridad de todos.',
  },
  {
    number: '02',
    title: 'Participar para comprender',
    text: 'Las personas participan, preguntan, prueban y reflexionan. La escucha y el diálogo forman parte del aprendizaje.',
  },
  {
    number: '03',
    title: 'Adaptar cada experiencia',
    text: 'Adecuamos el lenguaje, los contenidos y las dinámicas a la edad y a las características de cada grupo.',
  },
  {
    number: '04',
    title: 'Educar en positivo',
    text: 'Promovemos actitudes responsables desde el cuidado, la confianza y el respeto, sin recurrir al miedo.',
  },
]

export const galleryItems = [
  {
    src: assetUrl('images/activities/jornada-01.jpg'),
    alt: 'Niña participando en una experiencia educativa de seguridad vial',
    title: 'Aprendizaje mediante experiencias',
    category: 'Educación vial',
    className: 'md:col-span-2 md:row-span-2',
  },
  {
    src: assetUrl('images/activities/taller-01.jpg'),
    alt: 'Grupo de niños participando en un taller educativo',
    title: 'Talleres participativos',
    category: 'Sensibilización',
    className: '',
  },
  {
    src: assetUrl('images/activities/actividad-01.jpg'),
    alt: 'Grupo participante en una actividad educativa al aire libre',
    title: 'Comunidad y convivencia',
    category: 'Actividades',
    className: '',
  },
  {
    src: assetUrl('images/activities/educacion-vial-01.jpg'),
    alt: 'Espacio preparado para una actividad práctica de educación vial',
    title: 'Espacios para aprender',
    category: 'Prevención',
    className: 'md:col-span-2',
  },
]

export const collaborationTypes = [
  {
    icon: School,
    title: 'Centros educativos',
    text: 'Incorpora actividades de educación vial adaptadas a tu comunidad educativa.',
  },
  {
    icon: Building2,
    title: 'Ayuntamientos',
    text: 'Impulsa proyectos de prevención y concienciación con alcance ciudadano.',
  },
  {
    icon: HeartHandshake,
    title: 'Empresas',
    text: 'Vincula tu compromiso social a iniciativas educativas con propósito.',
  },
  {
    icon: HandHeart,
    title: 'Entidades colaboradoras',
    text: 'Suma capacidades, recursos y conocimiento para ampliar el impacto.',
  },
  {
    icon: Users,
    title: 'Voluntariado',
    text: 'Aporta tu tiempo y experiencia a una labor que protege y educa.',
  },
]

export const values = [
  { icon: ShieldCheck, label: 'Prevención' },
  { icon: HandHeart, label: 'Compromiso social' },
  { icon: Users, label: 'Participación' },
  { icon: HeartHandshake, label: 'Colaboración' },
]
