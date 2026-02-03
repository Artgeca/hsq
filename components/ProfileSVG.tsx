const ProfileSVG = () => {
  const hsq = {
    h: 400,
    b: 300,
    t1: 30,
    t2: 20,
    tw: 10,
    bl: 130,
    br: 130,
  };

  const viewBoxSize = hsq.b >= 400 || hsq.h >= 400 ? 600 : 500;

  const vb = {
    w: hsq.b > hsq.h ? hsq.b + viewBoxSize : hsq.h + viewBoxSize,
    h: hsq.b > hsq.h ? hsq.b + viewBoxSize : hsq.h + viewBoxSize,
  };

  const scaleF = vb.w / 800;

  return (
    <svg
      width='500'
      height='500'
      viewBox={`0 0 ${vb.w} ${vb.h}`}
      className='hidden border border-stone-700 bg-stone-50 sm:block'
    >
      <title>Profile</title>
      {/* Coordinate system */}
      <defs>
        <pattern
          id='grid1'
          width='10'
          height='10'
          patternUnits='userSpaceOnUse'
        >
          <path
            d='M0,0 L0,10,10,10,0,10 Z'
            fill='none'
            className='stroke-1 stroke-stone-100'
          />
        </pattern>
        <pattern
          id='grid2'
          width='50'
          height='50'
          patternUnits='userSpaceOnUse'
        >
          <path
            d='M0,0 L0,50,50,50,0,50 Z'
            fill='none'
            className='stroke-1 stroke-stone-200'
          />
        </pattern>
      </defs>
      <rect
        width='100%'
        height='100%'
        fill='url(#grid1)'
        className='stroke-stone-300'
      />
      <rect width='100%' height='100%' fill='url(#grid2)' />

      <line
        x1={0}
        y1={vb.h / 2}
        x2={vb.w}
        y2={vb.h / 2}
        className='stroke stroke-stone-400'
      />
      <line
        x1={vb.w / 2}
        y1={0}
        x2={vb.w / 2}
        y2={vb.h}
        className='stroke stroke-stone-400'
      />

      <text
        x={vb.w - 20 * scaleF}
        y={vb.h / 2 - 20 * scaleF}
        textAnchor='middle'
        dominantBaseline='central'
        fontSize={20 * scaleF}
        className='fill-stone-400'
      >
        y
      </text>
      <text
        x={vb.w / 2 + 20 * scaleF}
        y={20 * scaleF}
        textAnchor='middle'
        dominantBaseline='central'
        fontSize={20 * scaleF}
        className='fill-stone-400'
      >
        z
      </text>

      {/* Section */}
      <path
        id='tp'
        d={`M${vb.w / 2},${vb.h / 2 - hsq.h / 2} l${hsq.b / 2 - hsq.tw},0 l0,${hsq.t1} l-${hsq.b - 2 * hsq.tw},0 l0,-${hsq.t1} Z`}
        className='stroke fill-blue-200 stroke-black'
      />
      <path
        id='bp'
        d={`M${vb.w / 2},${vb.h / 2 + hsq.h / 2} l${hsq.b / 2 + hsq.br},0 l0,${hsq.t2} l-${hsq.b + hsq.br + hsq.bl},0 l0,-${hsq.t2} Z`}
        className='stroke fill-blue-200 stroke-black'
      />
      <path
        id='web1'
        d={`M${vb.w / 2 - hsq.b / 2},${vb.h / 2 - hsq.h / 2 + 5} l${hsq.tw},0 l0,${hsq.h - 5} l-${hsq.tw},0  Z`}
        className='stroke fill-blue-200 stroke-black'
      />
      <path
        id='web2'
        d={`M${vb.w / 2 + hsq.b / 2},${vb.h / 2 - hsq.h / 2 + 5} l0,${hsq.h - 5} l-${hsq.tw},0 l0,-${hsq.h - 5}  Z`}
        className='stroke fill-blue-200 stroke-black'
      />

      {/* Dimensions */}
      <defs>
        <filter x='0' y='0' width='1' height='1' id='white-bg'>
          <feFlood floodColor='white' result='bg' />
          <feComposite in='SourceGraphic' operator='over' />
        </filter>
      </defs>

      <g id='dim_bp'>
        <path
          d={`M${vb.w / 2 - hsq.b / 2 - hsq.bl - 10 * scaleF},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 120 * scaleF}, l${hsq.b + hsq.bl + hsq.br + 20 * scaleF},0`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 - hsq.b / 2 - hsq.bl},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 130 * scaleF} l0,-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 - hsq.b / 2 - hsq.bl - 7 * scaleF},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 130 * scaleF} l${14 * scaleF},-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 + hsq.b / 2 + hsq.br},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 130 * scaleF} l0,-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 + hsq.b / 2 + hsq.br - 7 * scaleF},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 130 * scaleF} l${14 * scaleF},-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <text
          x={vb.w / 2}
          y={vb.h / 2 + hsq.h / 2 + hsq.t2 + 100 * scaleF}
          textAnchor='middle'
          dominantBaseline='central'
          filter='url(#white-bg)'
          fontSize={22 * scaleF}
        >
          {hsq.b + hsq.bl + hsq.br}
        </text>
      </g>

      <g id='dim_b'>
        <path
          d={`M${vb.w / 2 - hsq.b / 2},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 70 * scaleF}, l${hsq.b},0`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 - hsq.b / 2},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 80 * scaleF} l0,-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 - hsq.b / 2 - 7 * scaleF},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 80 * scaleF} l${14 * scaleF},-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 + hsq.b / 2},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 80 * scaleF} l0,-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 + hsq.b / 2 - 7 * scaleF},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 80 * scaleF} l${14 * scaleF},-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <text
          x={vb.w / 2}
          y={vb.h / 2 + hsq.h / 2 + hsq.t2 + 45 * scaleF}
          textAnchor='middle'
          dominantBaseline='central'
          filter='url(#white-bg)'
          fontSize={22 * scaleF}
        >
          b={hsq.b}
        </text>
      </g>

      <g id='dim_bl'>
        <path
          d={`M${vb.w / 2 - hsq.b / 2 - hsq.bl - 10 * scaleF},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 70 * scaleF}, l${hsq.bl + 10 * scaleF},0`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 - hsq.b / 2 - hsq.bl},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 80 * scaleF} l0,-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 - hsq.b / 2 - hsq.bl - 7 * scaleF},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 80 * scaleF} l${14 * scaleF},-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <text
          x={vb.w / 2 - hsq.b / 2 - hsq.bl / 2}
          y={vb.h / 2 + hsq.h / 2 + hsq.t2 + 45 * scaleF}
          textAnchor='middle'
          dominantBaseline='central'
          filter='url(#white-bg)'
          fontSize={22 * scaleF}
        >
          {hsq.bl}
        </text>
      </g>

      <g id='dim_br'>
        <path
          d={`M${vb.w / 2 + hsq.b / 2 + hsq.br + 10 * scaleF},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 70 * scaleF}, l-${hsq.br + 10 * scaleF},0`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 + hsq.b / 2 + hsq.br},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 80 * scaleF} l0,-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 + hsq.b / 2 + hsq.br - 7 * scaleF},${vb.h / 2 + hsq.h / 2 + hsq.t2 + 80 * scaleF} l${14 * scaleF},-${20 * scaleF}`}
          className='stroke stroke-black'
        />
        <text
          x={vb.w / 2 + hsq.b / 2 + hsq.br / 2}
          y={vb.h / 2 + hsq.h / 2 + hsq.t2 + 45 * scaleF}
          textAnchor='middle'
          dominantBaseline='central'
          filter='url(#white-bg)'
          fontSize={22 * scaleF}
        >
          {hsq.br}
        </text>
      </g>

      <g id='dim_h'>
        <path
          d={`M${vb.w / 2 + hsq.b / 2 + hsq.br + 60 * scaleF},${vb.h / 2 + hsq.h / 2 + 10 * scaleF}, l0,-${hsq.h + 20 * scaleF}`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 + hsq.b / 2 + hsq.br + 70 * scaleF},${vb.h / 2 + hsq.h / 2}, l-${20 * scaleF},0`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 + hsq.b / 2 + hsq.br + 50 * scaleF},${vb.h / 2 + hsq.h / 2 - 7 * scaleF}, l${20 * scaleF},${14 * scaleF}`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 + hsq.b / 2 + hsq.br + 70 * scaleF},${vb.h / 2 - hsq.h / 2}, l-${100 * scaleF},0`}
          className='stroke stroke-black'
        />
        <path
          d={`M${vb.w / 2 + hsq.b / 2 + hsq.br + 50 * scaleF},${vb.h / 2 - hsq.h / 2 - 7 * scaleF}, l${20 * scaleF},${14 * scaleF}`}
          className='stroke stroke-black'
        />
        <text
          x={vb.w / 2 + hsq.b / 2 + hsq.br + 40 * scaleF}
          y={vb.h / 2}
          textAnchor='middle'
          dominantBaseline='central'
          filter='url(#white-bg)'
          fontSize={22 * scaleF}
          writingMode='sideways-lr'
        >
          h={hsq.h}
        </text>
      </g>

      {/* Marking */}
      <g id='mark_1'>
        <circle
          r={16 * scaleF}
          cx={vb.w / 2}
          cy={vb.h / 2 - hsq.h / 2 - 25 * scaleF}
          className='fill-stone-200 stroke-black'
        />
        <text
          x={vb.w / 2}
          y={vb.h / 2 - hsq.h / 2 - 23 * scaleF}
          fontSize={16 * scaleF}
          textAnchor='middle'
          alignmentBaseline='middle'
        >
          1
        </text>
      </g>

      <g id='mark_2'>
        <circle
          r={16 * scaleF}
          cx={vb.w / 2}
          cy={vb.h / 2 + hsq.h / 2 - 25 * scaleF}
          className='fill-stone-200 stroke-black'
        />
        <text
          x={vb.w / 2}
          y={vb.h / 2 + hsq.h / 2 - 23 * scaleF}
          fontSize={16 * scaleF}
          textAnchor='middle'
          alignmentBaseline='middle'
        >
          2
        </text>
      </g>

      <g id='mark_wl'>
        <circle
          r={16 * scaleF}
          cx={vb.w / 2 - hsq.b / 2 - 25 * scaleF}
          cy={vb.h / 2}
          className='fill-stone-200 stroke-black'
        />
        <text
          x={vb.w / 2 - hsq.b / 2 - 25 * scaleF}
          y={vb.h / 2}
          fontSize={16 * scaleF}
          textAnchor='middle'
          alignmentBaseline='middle'
        >
          w
        </text>
      </g>

      <g id='mark_wr'>
        <circle
          r={16 * scaleF}
          cx={vb.w / 2 + hsq.b / 2 + 25 * scaleF}
          cy={vb.h / 2}
          className='fill-stone-200 stroke-black'
        />
        <text
          x={vb.w / 2 + hsq.b / 2 + 25 * scaleF}
          y={vb.h / 2}
          fontSize={16 * scaleF}
          textAnchor='middle'
          alignmentBaseline='middle'
        >
          w
        </text>
      </g>
    </svg>
  );
};

export default ProfileSVG;
