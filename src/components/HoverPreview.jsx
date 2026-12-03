
export default function HoverPreview({ project }) {
  const brand = (project.brand || "").toLowerCase();

  const isChecklist = brand.includes("nook");

  const isLemon =
    brand.includes("ambition") ||
    brand.includes("future leaders");

  const isFilm = brand.includes("cl studios");

  const isEditor =
    brand.includes("technology") ||
    brand.includes("editorial");

  const isCampaign =
    project.id === "linkedin-campaigns";

  return (
    <span className="hover-preview" aria-hidden="true">
      <svg
        className="creative-illustration"
        viewBox="0 0 320 220"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* NOOK & NAIL */}

        {isChecklist && (
          <g>
            <g className="animated-clipboard">
              <rect
                x="108" y="30" width="120" height="166"
                fill="#555"
              />

              <rect
                x="100" y="22" width="120" height="166"
                fill="#f1efea" stroke="#171717"
                strokeWidth="2"
              />

              <rect
                x="130" y="13" width="60" height="20"
                rx="4" fill="#999"
              />

              <text
                x="160" y="51" textAnchor="middle"
                fontSize="11" fontWeight="bold"
                fill="#171717"
              >
                THE WEEKEND LIST
              </text>

              {[70, 100, 130].map((y, i) => (
                <g key={y}>
                  <rect
                    x="114" y={y}
                    width="16" height="16"
                    fill="none" stroke="#171717"
                    strokeWidth="1.5"
                  />

                  <path
                    d={`M116 ${y + 7} l6 7 l15 -19`}
                    fill="none"
                    stroke="#b91c24"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className={`animated-check check-${i}`}
                    pathLength="1"
                  />

                  <path
                    d={`M144 ${y + 8} H205`}
                    stroke="#777"
                    strokeWidth="2"
                  />
                </g>
              ))}

              <text
                x="160" y="170"
                textAnchor="middle"
                fontSize="11"
                fontStyle="italic"
                fill="#777"
              >
                Make it Saturday.
              </text>
            </g>

            <g className="animated-stamp">
              <rect
                x="194" y="145"
                width="100" height="38"
                fill="#b91c24"
                stroke="#f1efea"
                strokeWidth="2"
              />

              <text
                x="244" y="170"
                textAnchor="middle"
                fontSize="21"
                fontWeight="bold"
                fill="#fff"
              >
                DONE!
              </text>
            </g>

            <g className="creative-burst" stroke="#f1efea" strokeWidth="3">
              <path d="M76 50 L62 36" />
              <path d="M69 68 H48" />
              <path d="M84 37 V18" />
            </g>
          </g>
        )}

        {/* AMBITION LEARNING */}

        {isLemon && (
          <g>
            <g className="animated-glass">
              <path
                d="M166 75 L192 15"
                stroke="#b91c24"
                strokeWidth="7"
              />

              <path
                d="M104 65 L119 190 H191 L206 65 Z"
                fill="#f1efea"
                stroke="#171717"
                strokeWidth="3"
              />

              <path
                d="M112 100 L125 182 H185 L198 100 Z"
                fill="#999"
              />

              <path
                d="M112 100 Q135 92 155 100 T198 100"
                fill="none"
                stroke="#171717"
                strokeWidth="2"
              />

              {[0, 1, 2, 3].map((i) => (
                <circle
                  key={i}
                  cx={132 + i * 15}
                  cy={165 - (i % 2) * 10}
                  r={3 + i}
                  fill="#f1efea"
                  className={`animated-bubble bubble-${i}`}
                />
              ))}

              <text
                x="155" y="145"
                textAnchor="middle"
                fontSize="10"
                fontWeight="bold"
                fill="#171717"
              >
                BUSINESS 101
              </text>
            </g>

            <g className="animated-lemon">
              <circle
                cx="104" cy="65" r="32"
                fill="#f1efea"
                stroke="#171717"
                strokeWidth="3"
              />

              <circle
                cx="104" cy="65" r="25"
                fill="#bdbdbb"
                stroke="#171717"
              />

              {[0, 45, 90, 135].map((angle) => (
                <path
                  key={angle}
                  d="M79 65 H129"
                  stroke="#171717"
                  strokeWidth="1.5"
                  transform={`rotate(${angle} 104 65)`}
                />
              ))}

              <circle
                cx="104" cy="65" r="4"
                fill="#f1efea"
              />
            </g>

            <g className="animated-coin">
              <circle
                cx="245" cy="145" r="23"
                fill="#b91c24"
                stroke="#171717"
                strokeWidth="2"
              />

              <circle
                cx="245" cy="145" r="17"
                fill="none"
                stroke="#f1efea"
              />

              <text
                x="245" y="153"
                textAnchor="middle"
                fontSize="24"
                fontWeight="bold"
                fill="#fff"
              >
                {"\u20B9"}
              </text>
            </g>

            <path
              className="animated-growth"
              d="M220 95 L238 73 L254 81 L285 37 M265 37 H285 V57"
              fill="none"
              stroke="#b91c24"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
            />

            <g className="animated-profit">
              <text
                x="245" y="22"
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#b91c24"
              >
                BIG IDEAS.
              </text>
            </g>
          </g>
        )}

        {/* CL STUDIOS */}

        {isFilm && (
          <g>
            <g className="animated-clapper">
              <rect
                x="76" y="82"
                width="174" height="116"
                fill="#171717"
                stroke="#f1efea"
                strokeWidth="2"
              />

              <text
                x="163" y="105"
                textAnchor="middle"
                fontSize="15"
                fontWeight="bold"
                fill="#f1efea"
              >
                CL STUDIOS
              </text>

              <path
                d="M86 116 H240 M86 154 H240 M137 116 V154 M188 116 V154"
                stroke="#999"
              />

              {["SCENE", "TAKE", "ROLL"].map((label, i) => (
                <g key={label}>
                  <text
                    x={111 + i * 51}
                    y="130"
                    textAnchor="middle"
                    fontSize="8"
                    fill="#999"
                  >
                    {label}
                  </text>

                  <text
                    x={111 + i * 51}
                    y="145"
                    textAnchor="middle"
                    fontSize="14"
                    fill="#fff"
                  >
                    {["01", "27", "SJ"][i]}
                  </text>
                </g>
              ))}

              <text
                x="163" y="181"
                textAnchor="middle"
                fontSize="23"
                fontWeight="bold"
                fill="#f1efea"
                className="animated-action"
              >
                ACTION!
              </text>

              <g className="clapper-hinge">
                <rect
                  x="76" y="56"
                  width="174" height="26"
                  fill="#171717"
                  stroke="#f1efea"
                  strokeWidth="2"
                />

                {[80, 115, 150, 185, 220].map((x) => (
                  <path
                    key={x}
                    d={`M${x} 82 l15 -26 h15 l-15 26 Z`}
                    fill="#f1efea"
                  />
                ))}
              </g>
            </g>

            <g
              className="clapper-burst"
              stroke="#f1efea"
              strokeWidth="4"
              strokeLinecap="round"
            >
              <path d="M264 60 L283 44" />
              <path d="M270 78 H294" />
              <path d="M251 42 V19" />
            </g>
          </g>
        )}

        {/* TECHNOLOGY & TELECOM */}

        {isEditor && (
          <g>
            <g className="animated-document">
              <rect
                x="111" y="27"
                width="120" height="176"
                fill="#aaa"
              />

              <rect
                x="100" y="18"
                width="120" height="176"
                fill="#faf9f6"
                stroke="#171717"
                strokeWidth="2"
              />

              <text
                x="114" y="40"
                fontSize="13"
                fontWeight="bold"
                fill="#171717"
              >
                DRAFT 07.
              </text>

              {[55, 70, 85, 100, 115, 130, 145].map((y) => (
                <path
                  key={y}
                  d={`M114 ${y} H205`}
                  stroke="#777"
                  strokeWidth="2"
                />
              ))}

              <path
                className="editor-mark mark-1"
                d="M110 58 L207 50"
                stroke="#b91c24"
                strokeWidth="3"
                fill="none"
                pathLength="1"
              />

              <ellipse
                className="editor-mark mark-2"
                cx="160" cy="85"
                rx="49" ry="11"
                stroke="#b91c24"
                strokeWidth="3"
                fill="none"
                pathLength="1"
              />

              <path
                className="editor-mark mark-3"
                d="M178 143 L190 155 L222 112"
                stroke="#b91c24"
                strokeWidth="4"
                fill="none"
                pathLength="1"
              />

              <text
                x="114" y="178"
                fontSize="12"
                fontStyle="italic"
                fill="#b91c24"
              >
                Less is more.
              </text>
            </g>

            <g className="animated-rewrite">
              <text
                x="230" y="65"
                fontSize="15"
                fontWeight="bold"
                fill="#b91c24"
              >
                REWRITE!
              </text>
            </g>

            <path
              className="editor-mark mark-2"
              d="M65 113 Q48 77 91 77 M78 67 L91 77 L78 88"
              fill="none"
              stroke="#b91c24"
              strokeWidth="3"
              pathLength="1"
            />
          </g>
        )}

        
{/* LINKEDIN & GOOGLE CAMPAIGNS */}

{isCampaign && (
  <g>
    <g className="campaign-social-card">
      <rect
        x="44" y="25"
        width="132" height="170"
        fill="#f5f3ee"
        stroke="#999"
        strokeWidth="2"
      />

      <rect
        x="55" y="36"
        width="24" height="24"
        fill="#b91c24"
      />

      <text
        x="67" y="54"
        textAnchor="middle"
        fontSize="17"
        fontWeight="bold"
        fill="#fff"
      >
        in
      </text>

      <path
        d="M88 42 H162 M88 51 H140"
        stroke="#777"
        strokeWidth="3"
      />

      <path
        d="M55 72 H164 M55 80 H145"
        stroke="#999"
        strokeWidth="2"
      />

      <rect
        x="55" y="91"
        width="110" height="65"
        fill="#171717"
      />

      <text
        x="110" y="120"
        textAnchor="middle"
        fontSize="27"
        fontWeight="bold"
        fill="#fff"
      >
        78%
      </text>

      <text
        x="110" y="141"
        textAnchor="middle"
        fontSize="9"
        fill="#fff"
      >
        THE NEXT MOVE.
      </text>

      <rect
        x="55" y="166"
        width="110" height="17"
        fill="#b91c24"
      />

      <text
        x="110" y="178"
        textAnchor="middle"
        fontSize="9"
        fontWeight="bold"
        fill="#fff"
      >
        DOWNLOAD
      </text>
    </g>

    <g className="campaign-search-card">
      <rect
        x="165" y="44"
        width="112" height="156"
        rx="14"
        fill="#171717"
        stroke="#f5f3ee"
        strokeWidth="2"
      />

      <rect
        x="172" y="52"
        width="98" height="140"
        rx="9"
        fill="#f5f3ee"
      />

      <text
        x="221" y="75"
        textAnchor="middle"
        fontSize="15"
        fontWeight="bold"
        fill="#171717"
      >
        Google
      </text>

      <rect
        x="180" y="83"
        width="82" height="14"
        rx="7"
        fill="#fff"
        stroke="#aaa"
      />

      <text
        x="183" y="113"
        fontSize="8"
        fill="#171717"
      >
        Sponsored
      </text>

      <path
        d="M183 124 H258 M183 132 H243"
        stroke="#b91c24"
        strokeWidth="3"
      />

      <path
        d="M183 144 H257 M183 152 H249 M183 160 H235"
        stroke="#777"
        strokeWidth="2"
      />

      <path
        d="M183 174 H253 M183 180 H239"
        stroke="#bbb"
        strokeWidth="2"
      />
    </g>

    <g
      className="campaign-burst"
      stroke="#b91c24"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M32 40 L18 26" />
      <path d="M290 42 L305 27" />
      <path d="M292 60 H310" />
    </g>
  </g>
)}

        

        {!isChecklist &&
        !isLemon &&
        !isFilm &&
        !isEditor &&
        !isCampaign && (
          <g className="animated-document">
            <rect
              x="90" y="25"
              width="140" height="170"
              fill="#f1efea"
              stroke="#171717"
              strokeWidth="2"
            />

            <text
              x="160" y="65"
              textAnchor="middle"
              fontSize="14"
              fontWeight="bold"
              fill="#171717"
            >
              CREATIVE FILE
            </text>

            {[85, 105, 125, 145].map((y) => (
              <path
                key={y}
                d={`M110 ${y} H210`}
                stroke="#777"
                strokeWidth="2"
              />
            ))}
          </g>
        )}
      </svg>
    </span>
  );
}
