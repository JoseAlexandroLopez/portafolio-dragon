import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { IDIOMA } from '../../data/idiomaPanel'
import Icono from '../Icono'

const TEXTOS = {
  es: {
    mover: (n) => `Mover ${n}`,
    instrucciones:
      'Presiona espacio para levantar, usa las flechas para mover y espacio otra vez para soltar. Escape cancela.',
    levantado: 'Levantado.',
    posicion: (n) => `Posición ${n}.`,
    soltado: (n) => `Soltado en la posición ${n}.`,
    cancelado: 'Movimiento cancelado.',
  },
  en: {
    mover: (n) => `Move ${n}`,
    instrucciones:
      'Press space to lift, use the arrows to move and space again to drop. Escape cancels.',
    levantado: 'Lifted.',
    posicion: (n) => `Position ${n}.`,
    soltado: (n) => `Dropped at position ${n}.`,
    cancelado: 'Move cancelled.',
  },
}

function Elemento({ id, nombre, bloqueada, className, children }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled: bloqueada })

  const asa = (
    <button
      ref={setActivatorNodeRef}
      type="button"
      {...attributes}
      {...listeners}
      aria-label={TEXTOS[IDIOMA].mover(nombre)}
      aria-disabled={bloqueada}
      className={`flex size-11 shrink-0 touch-none items-center justify-center rounded-lg ${
        bloqueada
          ? 'cursor-not-allowed text-piedra'
          : 'cursor-grab text-niebla hover:text-oro'
      }`}
    >
      <Icono nombre="asa" tamano={22} />
    </button>
  )

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={`${className} ${isDragging ? 'relative z-10 border-oro' : ''}`}
    >
      {children(asa)}
    </li>
  )
}

// Lista que se ordena arrastrando (ratón, dedo o teclado).
// "elementos": [{ id, nombre }]. "children" recibe (elemento, asa) y devuelve el contenido.
function ListaOrdenable({
  elementos,
  alReordenar,
  bloqueada = false,
  className,
  claseElemento = '',
  children,
}) {
  const t = TEXTOS[IDIOMA]
  const ids = elementos.map(({ id }) => id)
  const posicion = (id) => ids.indexOf(id) + 1

  const sensores = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  function alSoltar({ active, over }) {
    if (!over || active.id === over.id) return
    alReordenar(
      arrayMove(ids, ids.indexOf(active.id), ids.indexOf(over.id)),
    )
  }

  return (
    <DndContext
      sensors={sensores}
      collisionDetection={closestCenter}
      onDragEnd={alSoltar}
      accessibility={{
        screenReaderInstructions: { draggable: t.instrucciones },
        announcements: {
          onDragStart: () => t.levantado,
          onDragOver: ({ over }) => over && t.posicion(posicion(over.id)),
          onDragEnd: ({ over }) => over && t.soltado(posicion(over.id)),
          onDragCancel: () => t.cancelado,
        },
      }}
    >
      <SortableContext items={ids} strategy={rectSortingStrategy}>
        <ul className={className}>
          {elementos.map((elemento) => (
            <Elemento
              key={elemento.id}
              id={elemento.id}
              nombre={elemento.nombre}
              bloqueada={bloqueada}
              className={claseElemento}
            >
              {(asa) => children(elemento, asa)}
            </Elemento>
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  )
}

export default ListaOrdenable
