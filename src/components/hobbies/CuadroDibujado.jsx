// Dibujo que espera debajo de la tinta mientras no haya una obra o una foto.
function CuadroDibujado() {
  return (
    <svg
      viewBox="0 0 480 260"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="size-full"
    >
      <rect width="480" height="260" className="fill-washi-2" />
      <circle cx="318" cy="104" r="66" className="fill-bermellon" />
      <path
        d="M0 190 70 116l44 42 66-92 74 106 40-38 60 62 46-34 80 70v28H0z"
        className="fill-sumi-3"
      />
      <path
        d="M0 206c60-26 120-18 190 4s150 22 290-12v62H0z"
        className="fill-oro"
      />
      <path
        d="M0 232c80-16 170-6 250 8s150 8 230-8v28H0z"
        className="fill-bermellon-osc"
      />
      <g
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-sumi"
      >
        <path d="M24 78c14-10 24-10 36 0M68 62c12-9 22-9 32 0M410 70c12-9 22-9 34 0" />
        <path
          d="M30 214c40-10 80-8 120 2M236 222c60 8 110 4 170-8"
          opacity="0.35"
        />
      </g>
    </svg>
  )
}

export default CuadroDibujado
