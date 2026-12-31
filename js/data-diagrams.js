/* ==========================================================================
   16 张原创高清矢量 SVG 地质原理/成矿模式图
   全部使用 CSS 主题变量自适应浅色/深色模式，ID 前缀唯一防止冲突
   直接按 ID 与对应章节知识点并排渲染，点击可全屏灯箱放大
   ========================================================================== */
window.DIAGRAMS_DATA = {
  'fig-ch2-concepts': {
    title: '矿床—矿体—矿石—脉石—夹石—围岩层级关系',
    source: '据复习总结 Slide 6 & 第2章 P6–P8 绘制',
    caption: '记住两条相对性：① 矿石矿物 vs 脉石矿物取决于具体矿床和经济技术条件；② 脉石是矿床学总称（脉石矿物+夹石），夹石是采矿学概念（达不到工业要求、超厚要剔除的岩石）。',
    svg: `<svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="310" rx="8" fill="var(--svg-bg)"/>
      <!-- 围岩大背景 -->
      <rect x="18" y="18" width="604" height="274" rx="10" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke-strong)" stroke-width="1.5" stroke-dasharray="6,4"/>
      <text x="34" y="42" font-size="13" font-weight="700" fill="var(--svg-text)">围岩（矿体周围的岩石；特殊：母岩、原岩）</text>
      <!-- 整个区域称为矿床 -->
      <rect x="44" y="56" width="552" height="218" rx="10" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.8"/>
      <text x="60" y="80" font-size="13.5" font-weight="800" fill="var(--svg-blue)">矿床（经济技术条件可采的综合地质体）</text>
      <!-- 矿体 -->
      <path d="M84,116 Q210,88 390,104 Q525,116 558,158 Q568,214 480,238 Q340,256 170,242 Q76,226 84,168 Z" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="2"/>
      <text x="116" y="128" font-size="13" font-weight="800" fill="var(--svg-brown)">矿体（独立地质体，可采范围）</text>
      <!-- 矿石区域 -->
      <rect x="110" y="142" width="246" height="84" rx="8" fill="var(--svg-surface)" stroke="var(--svg-stroke-strong)" stroke-width="1.4"/>
      <text x="122" y="162" font-size="12" font-weight="700" fill="var(--svg-text)">矿石（有经济价值的矿物集合体）</text>
      <rect x="122" y="172" width="106" height="42" rx="6" fill="var(--svg-green-soft)" stroke="var(--svg-green)"/>
      <text x="175" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-green)">矿石矿物</text>
      <text x="175" y="206" text-anchor="middle" font-size="10" fill="var(--svg-muted)">可利用(金属/非金属)</text>
      <rect x="238" y="172" width="106" height="42" rx="6" fill="var(--svg-slate-soft)" stroke="var(--svg-slate)"/>
      <text x="291" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">脉石矿物</text>
      <text x="291" y="206" text-anchor="middle" font-size="10" fill="var(--svg-muted)">无用(常非金属/也可金属)</text>
      <!-- 夹石 -->
      <rect x="378" y="146" width="152" height="72" rx="8" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.4"/>
      <text x="454" y="172" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-red)">夹石（采矿学）</text>
      <text x="454" y="190" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">矿体内不达标岩石</text>
      <text x="454" y="206" text-anchor="middle" font-size="10" fill="var(--svg-muted)">超厚必须剔除（防贫化）</text>
      <!-- 底部括号示意 脉石 -->
      <path d="M291,222 L291,254 L454,254 L454,222" fill="none" stroke="var(--svg-purple)" stroke-width="1.8"/>
      <rect x="298" y="242" width="150" height="22" rx="11" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)"/>
      <text x="373" y="257" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-purple)">脉石（矿床学）= 脉石矿物+夹石</text>
    </svg>`
  },

  'fig-ch3-system': {
    title: '成矿系统理论“源—运—储—变—保”五要素示意',
    source: '据复习总结 Slide 7（翟裕生，1999）绘制',
    caption: '矿床学最基本的三个问题：成矿物质的来源（源）、搬迁运移（运）、沉淀富集（储），加上后期改造（变）和能否留存下来（保），构成完整成矿系统。',
    svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <marker id="ch3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 Z" fill="var(--svg-blue)"/>
        </marker>
      </defs>
      <rect width="640" height="270" rx="8" fill="var(--svg-bg)"/>
      <!-- 地质剖面背景 -->
      <rect x="20" y="20" width="230" height="58" fill="var(--svg-blue-soft)" opacity="0.55"/>
      <rect x="20" y="78" width="230" height="72" fill="var(--svg-green-soft)" opacity="0.55"/>
      <rect x="20" y="150" width="230" height="100" fill="var(--svg-amber-soft)" opacity="0.55"/>
      <text x="32" y="42" font-size="11" fill="var(--svg-muted)">地表 / 海平面</text>
      <text x="32" y="102" font-size="11.5" font-weight="700" fill="var(--svg-text)">地壳（储矿场所）</text>
      <text x="32" y="220" font-size="11.5" font-weight="700" fill="var(--svg-brown)">上地幔 / 软流圈（深源）</text>
      <!-- 岩浆上升通道 -->
      <path d="M135,235 Q148,185 138,145 L146,105 L142,72" fill="none" stroke="var(--svg-red)" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="144" cy="145" rx="22" ry="12" fill="var(--svg-red)" opacity="0.85"/>
      <circle cx="144" cy="86" r="14" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="2"/>
      <text x="144" y="90" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-red)">成矿</text>
      <!-- 右侧五要素流程 -->
      <rect x="278" y="22" width="340" height="226" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="448" y="48" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">成矿系统五大核心要素</text>
      <!-- 5 boxes -->
      <rect x="296" y="64" width="54" height="58" rx="8" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.6"/>
      <text x="323" y="91" text-anchor="middle" font-size="17" font-weight="800" fill="var(--svg-red)">源</text>
      <text x="323" y="109" text-anchor="middle" font-size="9.5" fill="var(--svg-text)">物质来源</text>
      <line x1="350" y1="93" x2="362" y2="93" stroke="var(--svg-blue)" stroke-width="1.8" marker-end="url(#ch3-arr)"/>

      <rect x="364" y="64" width="54" height="58" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="391" y="91" text-anchor="middle" font-size="17" font-weight="800" fill="var(--svg-brown)">运</text>
      <text x="391" y="109" text-anchor="middle" font-size="9.5" fill="var(--svg-text)">搬迁运移</text>
      <line x1="418" y1="93" x2="430" y2="93" stroke="var(--svg-blue)" stroke-width="1.8" marker-end="url(#ch3-arr)"/>

      <rect x="432" y="64" width="54" height="58" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
      <text x="459" y="91" text-anchor="middle" font-size="17" font-weight="800" fill="var(--svg-blue)">储</text>
      <text x="459" y="109" text-anchor="middle" font-size="9.5" fill="var(--svg-text)">沉淀富集</text>
      <line x1="486" y1="93" x2="498" y2="93" stroke="var(--svg-blue)" stroke-width="1.8" marker-end="url(#ch3-arr)"/>

      <rect x="500" y="64" width="54" height="58" rx="8" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.6"/>
      <text x="527" y="91" text-anchor="middle" font-size="17" font-weight="800" fill="var(--svg-purple)">变</text>
      <text x="527" y="109" text-anchor="middle" font-size="9.5" fill="var(--svg-text)">后期改造</text>
      <line x1="554" y1="93" x2="564" y2="93" stroke="var(--svg-blue)" stroke-width="1.8" marker-end="url(#ch3-arr)"/>

      <rect x="566" y="64" width="36" height="58" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6"/>
      <text x="584" y="91" text-anchor="middle" font-size="16" font-weight="800" fill="var(--svg-green)">保</text>
      <text x="584" y="109" text-anchor="middle" font-size="9" fill="var(--svg-text)">保存</text>

      <!-- 要点 -->
      <rect x="296" y="138" width="306" height="94" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <text x="308" y="159" font-size="11.5" font-weight="700" fill="var(--svg-text)">三大基本问题（必考主线）：</text>
      <text x="308" y="180" font-size="11.2" fill="var(--svg-red)">① 成矿物质来源：地幔 / 地壳 / 围岩萃取</text>
      <text x="308" y="199" font-size="11.2" fill="var(--svg-brown)">② 搬迁运移：岩浆、真溶液络合物、胶体、流体</text>
      <text x="308" y="218" font-size="11.2" fill="var(--svg-blue)">③ 沉淀富集：降T/降P、沸腾、混合、pH/Eh变化、围岩反应</text>
    </svg>`
  },

  'fig-ch4-bowen': {
    title: '早 / 晚期岩浆结晶分异与鲍文反应系列对比',
    source: '据第4章-2岩浆结晶分异矿床 P11–P37 绘制',
    caption: '区分关键看“谁先结晶”：早期矿床（铬铁矿）早于橄榄石/辉石晶出，呈自形晶、豆状构造；晚期矿床（钒钛磁铁矿）晚于硅酸盐晶出，含矿残浆填在晶间形成“海绵陨铁结构”。',
    svg: `<svg viewBox="0 0 640 285" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="285" rx="8" fill="var(--svg-bg)"/>
      <!-- 左侧：早期 -->
      <rect x="18" y="18" width="290" height="248" rx="10" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="163" y="42" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-brown)">早期岩浆分结矿床（高温先晶出）</text>
      <!-- 岩浆房分层 -->
      <rect x="40" y="56" width="246" height="96" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <text x="163" y="76" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">后期结晶硅酸盐（斜长石/辉石，比重小上浮）</text>
      <rect x="40" y="114" width="246" height="38" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <!-- 自形铬铁矿菱形 -->
      <polygon points="75,126 83,134 75,142 67,134" fill="var(--svg-brown)"/>
      <polygon points="105,124 114,133 105,142 96,133" fill="var(--svg-brown)"/>
      <polygon points="138,127 146,135 138,143 130,135" fill="var(--svg-brown)"/>
      <polygon points="175,125 184,134 175,143 166,134" fill="var(--svg-brown)"/>
      <polygon points="212,126 220,134 212,142 204,134" fill="var(--svg-brown)"/>
      <polygon points="248,124 256,132 248,140 240,132" fill="var(--svg-brown)"/>
      <text x="163" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-brown)">重力下沉堆积于底部/边部 ↓</text>
      <text x="36" y="176" font-size="11.5" fill="var(--svg-text)">• <tspan font-weight="700">时间顺序</tspan>：矿石矿物 <tspan font-weight="700">先于</tspan> 硅酸盐</text>
      <text x="36" y="196" font-size="11.5" fill="var(--svg-text)">• <tspan font-weight="700">结构构造</tspan>：<tspan font-weight="700">自形晶结构</tspan>、浸染/豆状构造</text>
      <text x="36" y="216" font-size="11.5" fill="var(--svg-text)">• <tspan font-weight="700">矿体与蚀变</tspan>：渐变过渡、<tspan font-weight="700">无明显蚀变</tspan></text>
      <text x="36" y="236" font-size="11.5" fill="var(--svg-text)">• <tspan font-weight="700">代表矿种</tspan>：Cr、Pt、金刚石（罗布莎/布什维尔德）</text>
      <text x="36" y="255" font-size="11" fill="var(--svg-brown)">• <tspan font-weight="700">M/F 比值</tspan>：6.5～15（纯橄岩/斜辉橄榄岩）</text>

      <!-- 右侧：晚期 -->
      <rect x="332" y="18" width="290" height="248" rx="10" fill="var(--svg-surface)" stroke="var(--svg-blue)" stroke-width="1.6"/>
      <text x="477" y="42" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-blue)">晚期岩浆分结矿床（晶间残浆）</text>
      <!-- 海绵陨铁示意 -->
      <rect x="354" y="56" width="246" height="96" rx="6" fill="var(--svg-slate-soft)" stroke="var(--svg-stroke-strong)"/>
      <!-- 黑色填隙底 + 白色自形硅酸盐颗粒 -->
      <rect x="362" y="64" width="230" height="80" rx="4" fill="#334155"/>
      <rect x="372" y="72" width="38" height="26" rx="4" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <rect x="422" y="70" width="44" height="30" rx="4" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <rect x="478" y="74" width="34" height="24" rx="4" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <rect x="524" y="72" width="56" height="28" rx="4" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <rect x="380" y="108" width="52" height="26" rx="4" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <rect x="444" y="108" width="42" height="28" rx="4" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <rect x="498" y="106" width="46" height="28" rx="4" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <text x="477" y="161" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-blue)">标志：海绵陨铁结构（暗色他形矿石包裹浅色自形晶）</text>
      <text x="350" y="180" font-size="11.5" fill="var(--svg-text)">• <tspan font-weight="700">时间顺序</tspan>：矿石矿物 <tspan font-weight="700">晚于</tspan> 硅酸盐</text>
      <text x="350" y="200" font-size="11.5" fill="var(--svg-text)">• <tspan font-weight="700">成矿作用</tspan>：重力下沉 + <tspan font-weight="700">压滤贯入</tspan>裂隙</text>
      <text x="350" y="220" font-size="11.5" fill="var(--svg-text)">• <tspan font-weight="700">矿体与蚀变</tspan>：贯入型界线清、可有弱蚀变</text>
      <text x="350" y="240" font-size="11.5" fill="var(--svg-text)">• <tspan font-weight="700">代表矿种</tspan>：Fe-Ti-V、P（攀枝花辉长岩体）</text>
      <text x="350" y="257" font-size="11" fill="var(--svg-blue)">• <tspan font-weight="700">M/F 比值</tspan>：0～2（辉长岩-斜长岩）</text>
    </svg>`
  },

  'fig-ch4-liquation': {
    title: '汤中立（1995）深部熔离—贯入成矿模式（甘肃金川）',
    source: '据复习总结 Slide 10（汤中立，1995）& 第4章-3绘制',
    caption: '记住两组核心深度：裂谷/地幔柱背景下，幔源岩浆源区深度 100~200 km，深部岩浆房熔离后上侵至地壳 15~20 km 处成矿；金川 96% 以上储量属“深部熔离-贯入型”。',
    svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="300" rx="8" fill="var(--svg-bg)"/>
      <!-- 左侧深度标尺 -->
      <rect x="20" y="20" width="142" height="260" rx="8" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="91" y="45" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-red)">裂谷 / 地幔柱</text>
      <text x="91" y="66" text-anchor="middle" font-size="11" fill="var(--svg-muted)">构造背景</text>
      <rect x="34" y="88" width="114" height="54" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="91" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-blue)">成矿深度</text>
      <text x="91" y="130" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">15 ~ 20 km</text>
      <line x1="91" y1="194" x2="91" y2="148" stroke="var(--svg-red)" stroke-width="2.5"/>
      <polygon points="91,142 86,152 96,152" fill="var(--svg-red)"/>
      <rect x="34" y="198" width="114" height="60" rx="6" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="91" y="222" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-red)">幔源岩浆源区</text>
      <text x="91" y="242" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">100 ~ 200 km</text>

      <!-- 右侧剖面图 -->
      <rect x="180" y="20" width="440" height="260" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke-strong)"/>
      <!-- 地表起伏 -->
      <path d="M180,68 Q310,44 430,54 Q525,60 620,76 L620,280 L180,280 Z" fill="var(--svg-surface)"/>
      <text x="200" y="88" font-size="11" fill="var(--svg-muted)">边缘隆起 / 裂谷拉张带</text>
      <!-- 地幔底 -->
      <rect x="180" y="232" width="440" height="48" fill="var(--svg-red-soft)"/>
      <text x="400" y="261" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-red)">地幔岩浆源（含 Fe-Ni-Cu-S 硫化物熔体）</text>
      <!-- 通道 -->
      <path d="M362,232 L352,188 L374,188 L382,232 Z" fill="var(--svg-red)" opacity="0.65"/>
      <!-- 深部中间岩浆房分层 -->
      <ellipse cx="364" cy="172" rx="92" ry="40" fill="var(--svg-bg)" stroke="var(--svg-stroke-strong)" stroke-width="1.6"/>
      <path d="M276,158 Q364,148 452,158 Q440,140 364,132 Q288,140 276,158 Z" fill="var(--svg-purple-soft)"/>
      <text x="364" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-purple)">Ⅰ 硅酸岩岩浆</text>
      <rect x="282" y="158" width="164" height="16" fill="var(--svg-amber-soft)"/>
      <text x="364" y="170" text-anchor="middle" font-size="9.5" fill="var(--svg-brown)">Ⅱ 含矿(硫化物)硅酸岩岩浆</text>
      <rect x="292" y="174" width="144" height="16" fill="var(--svg-green-soft)"/>
      <text x="364" y="186" text-anchor="middle" font-size="9.5" fill="var(--svg-green)">Ⅲ 富矿岩浆（稠密浸染）</text>
      <path d="M306,190 L422,190 Q364,216 306,190 Z" fill="#1E293B"/>
      <text x="364" y="203" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">Ⅳ 硫化物矿浆</text>
      <!-- 上部浅层岩体与贯入矿体 -->
      <path d="M388,136 L442,68 L480,68 L412,140 Z" fill="var(--svg-slate-soft)" stroke="var(--svg-stroke-strong)"/>
      <path d="M412,112 L462,74 L472,82 L420,122 Z" fill="#1E293B"/>
      <text x="530" y="92" font-size="11" font-weight="700" fill="var(--svg-text)">多次脉动上侵：</text>
      <text x="530" y="109" font-size="10.2" fill="var(--svg-muted)">① 就地熔离（贫）</text>
      <text x="530" y="125" font-size="10.2" fill="var(--svg-red)" font-weight="700">② 深部熔离-贯入</text>
      <text x="530" y="139" font-size="9.8" fill="var(--svg-red)">（金川占 96%+）</text>
      <text x="530" y="156" font-size="10.2" fill="var(--svg-muted)">③ 晚期贯入（致密富）</text>
      <text x="530" y="172" font-size="10.2" fill="var(--svg-muted)">④ 接触交代型（少量）</text>
    </svg>`
  },

  'fig-ch4-kimberlite': {
    title: '金伯利岩筒（岩浆爆发型金刚石矿床）成矿模式',
    source: '据第4章-4岩浆爆发和凝结矿床 P6–P18 绘制',
    caption: '金刚石在 200~300 km 深处（1200~1800℃，6~7 GPa）稳定结晶；金伯利岩浆高速裹挟上升，在距地表 2~3 km 处爆发形成“胡萝卜状”岩筒。注意产于稳定克拉通！',
    svg: `<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="270" rx="8" fill="var(--svg-bg)"/>
      <!-- 地壳分层 -->
      <rect x="20" y="40" width="600" height="72" fill="var(--svg-surface-alt)"/>
      <rect x="20" y="112" width="600" height="84" fill="var(--svg-slate-soft)"/>
      <rect x="20" y="196" width="600" height="58" fill="var(--svg-red-soft)"/>
      <text x="34" y="34" font-size="11.5" font-weight="700" fill="var(--svg-text)">稳定地台 / 克拉通（与裂谷深断裂有关）</text>
      <text x="34" y="64" font-size="10.5" fill="var(--svg-muted)">沉积岩盖层 / 地表（火山口堆积凝灰角砾）</text>
      <text x="34" y="150" font-size="10.5" fill="var(--svg-muted)">古老结晶基底（岩石圈地壳）</text>
      <text x="34" y="232" font-size="11.5" font-weight="700" fill="var(--svg-red)">深部上地幔（200~300 km）：金刚石稳定区</text>
      <!-- 胡萝卜状岩筒 -->
      <polygon points="222,40 342,40 302,135 289,232 275,232 262,135" fill="var(--svg-brown-soft)" stroke="var(--svg-brown)" stroke-width="2"/>
      <!-- 火山口 -->
      <polygon points="196,40 222,40 228,52 336,52 342,40 368,40 346,24 218,24" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <!-- 钻石标记 -->
      <polygon points="282,70 288,78 282,86 276,78" fill="var(--svg-blue)"/>
      <polygon points="262,92 268,100 262,108 256,100" fill="var(--svg-blue)"/>
      <polygon points="304,90 310,98 304,106 298,98" fill="var(--svg-blue)"/>
      <polygon points="282,130 287,137 282,144 277,137" fill="var(--svg-blue)"/>
      <polygon points="282,190 287,197 282,204 277,197" fill="var(--svg-blue)"/>
      <!-- 右侧标注 -->
      <line x1="342" y1="54" x2="395" y2="54" stroke="var(--svg-stroke-strong)" stroke-dasharray="3,2"/>
      <text x="402" y="58" font-size="11.5" font-weight="700" fill="var(--svg-text)">火山口相 / 凝灰角砾带</text>
      <line x1="316" y1="98" x2="395" y2="98" stroke="var(--svg-stroke-strong)" stroke-dasharray="3,2"/>
      <text x="402" y="96" font-size="11.5" font-weight="700" fill="var(--svg-brown)">爆发相（岩筒/岩管）</text>
      <text x="402" y="112" font-size="10.5" fill="var(--svg-muted)">角砾云母橄榄岩 · 2~3 km处爆发</text>
      <line x1="294" y1="158" x2="395" y2="158" stroke="var(--svg-stroke-strong)" stroke-dasharray="3,2"/>
      <text x="402" y="156" font-size="11.5" font-weight="700" fill="var(--svg-text)">根部侵入相（岩墙/岩脉）</text>
      <text x="402" y="172" font-size="10.5" fill="var(--svg-muted)">斑状金伯利岩（富挥发分 CO₂、H₂O）</text>
      <line x1="289" y1="216" x2="395" y2="216" stroke="var(--svg-red)" stroke-dasharray="3,2"/>
      <text x="402" y="214" font-size="11.5" font-weight="700" fill="var(--svg-red)">形成温压：1200~1800℃</text>
      <text x="402" y="230" font-size="10.5" fill="var(--svg-text)">6~7 GPa（高速上升防石墨化）</text>
    </svg>`
  },

  'fig-ch5-pegmatite': {
    title: '花岗伟晶岩内部结构分带 & 区域分带示意',
    source: '据复习总结 Slide 11（Cerny et al., 2012）& 第5章 P47–P59 绘制',
    caption: '外→内分带越来越粗、越来越晚；区域上远离花岗岩母岩方向，分异增强、挥发分增多、分带复杂化、交代作用增强，矿化从无矿→Be→Nb/Ta→Li/Cs/Be/Ta/Nb。',
    svg: `<svg viewBox="0 0 640 275" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="275" rx="8" fill="var(--svg-bg)"/>
      <!-- 左图：内部同心分带 -->
      <rect x="16" y="16" width="290" height="243" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="161" y="39" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">内部结构分带（分异完全型）</text>
      <ellipse cx="161" cy="138" rx="126" ry="82" fill="var(--svg-slate-soft)" stroke="var(--svg-stroke-strong)" stroke-width="1.5"/>
      <ellipse cx="161" cy="138" rx="98" ry="63" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>
      <ellipse cx="161" cy="138" rx="70" ry="44" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.3"/>
      <ellipse cx="161" cy="138" rx="42" ry="25" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.4"/>
      <text x="161" y="70" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-text)">① 边缘带（细晶岩/微粒）</text>
      <text x="161" y="88" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-brown)">② 外侧带（文象结构带）</text>
      <text x="161" y="109" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-green)">③ 中间带（块体微斜长石）</text>
      <text x="161" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-blue)">④ 石英核</text>
      <text x="161" y="242" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">后期叠加：钠长石化/锂云母交代带（稀有金属富集）</text>

      <!-- 右图：Cerny 2012 区域分带 -->
      <rect x="322" y="16" width="302" height="243" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="473" y="39" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">区域分带（Cerny et al., 2012）</text>
      <!-- 底部花岗岩母岩 -->
      <path d="M338,242 L608,242 L584,196 Q473,174 362,196 Z" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.5"/>
      <text x="473" y="224" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-red)">花岗岩母岩（内部常无矿）</text>
      <!-- 分带弧线 -->
      <path d="M348,176 Q473,144 598,176" fill="none" stroke="var(--svg-blue)" stroke-dasharray="4,3"/>
      <text x="473" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-blue)">Be（绿柱石带）</text>
      <path d="M344,142 Q473,108 602,142" fill="none" stroke="var(--svg-green)" stroke-dasharray="4,3"/>
      <text x="473" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-green)">Be、Nb、Ta 带</text>
      <path d="M340,108 Q473,74 606,108" fill="none" stroke="var(--svg-purple)" stroke-dasharray="4,3"/>
      <text x="473" y="97" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-purple)">Li、Be、Ta、Nb 带</text>
      <text x="473" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-red)">Li、Cs、Be、Ta、Nb（分异最强，约 1~3 km）</text>
      <!-- 上升趋势箭头 -->
      <line x1="606" y1="188" x2="606" y2="68" stroke="var(--svg-brown)" stroke-width="2"/>
      <polygon points="606,60 601,71 611,71" fill="var(--svg-brown)"/>
      <text x="598" y="128" font-size="9.5" fill="var(--svg-brown)" text-anchor="end">挥发分↑ 分带复杂↑</text>
    </svg>`
  },

  'fig-ch6-structures': {
    title: '热液三类控矿构造：导矿 → 配矿 → 容矿',
    source: '据第6章-1热液矿床概论 P12–P18 绘制',
    caption: '记忆类比：“高速主干道（导矿）→ 省道支路（配矿）→ 停车位/储库（容矿）”。注意成矿后构造往往决定矿床是保存还是破坏。',
    svg: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <marker id="ch6s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 Z" fill="var(--svg-red)"/>
        </marker>
      </defs>
      <rect width="640" height="240" rx="8" fill="var(--svg-bg)"/>
      <!-- 导矿构造 -->
      <rect x="20" y="34" width="172" height="172" rx="10" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.6"/>
      <text x="106" y="60" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-red)">导矿构造</text>
      <text x="106" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">区域性深大断裂</text>
      <line x1="106" y1="184" x2="106" y2="100" stroke="var(--svg-red)" stroke-width="4" marker-end="url(#ch6s-arr)"/>
      <text x="106" y="196" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">沟通深部热液源，控成矿带</text>
      <line x1="192" y1="120" x2="226" y2="120" stroke="var(--svg-red)" stroke-width="2.5" marker-end="url(#ch6s-arr)"/>

      <!-- 配矿构造 -->
      <rect x="232" y="34" width="172" height="172" rx="10" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="318" y="60" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-brown)">配矿构造</text>
      <text x="318" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">次级分支断裂/环状带</text>
      <path d="M268,162 L318,132 L366,104" fill="none" stroke="var(--svg-amber)" stroke-width="3"/>
      <path d="M318,132 L366,158" fill="none" stroke="var(--svg-amber)" stroke-width="3"/>
      <text x="318" y="196" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">分配热液流向，控矿田/矿床</text>
      <line x1="404" y1="120" x2="438" y2="120" stroke="var(--svg-red)" stroke-width="2.5" marker-end="url(#ch6s-arr)"/>

      <!-- 容矿构造 -->
      <rect x="444" y="34" width="176" height="172" rx="10" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
      <text x="532" y="60" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-blue)">容矿构造</text>
      <text x="532" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">裂隙/背斜轴部/破碎带</text>
      <path d="M478,150 Q532,96 586,150" fill="none" stroke="var(--svg-blue)" stroke-width="3"/>
      <ellipse cx="532" cy="126" rx="26" ry="11" fill="var(--svg-red)" opacity="0.85"/>
      <text x="532" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">矿体</text>
      <text x="532" y="196" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">直接存矿空间，控矿体形态</text>
    </svg>`
  },

  'fig-ch6-skarn': {
    title: '矽卡岩型矿床双交代作用 & 两期五阶段示意',
    source: '据第6章-2矽卡岩型矿床 P10–P60 绘制',
    caption: '内矽卡岩在侵入岩侧，外矽卡岩在碳酸盐岩侧；成矿经过两期五阶段：干矽卡岩（无矿）→ 湿矽卡岩（磁铁矿）→ 氧化物（白钨/锡石）→ 早硫化物（Fe-Cu）→ 晚硫化物（Pb-Zn）。',
    svg: `<svg viewBox="0 0 640 285" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="285" rx="8" fill="var(--svg-bg)"/>
      <!-- 上部：接触带剖面 -->
      <rect x="20" y="16" width="175" height="106" rx="6" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="107" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-red)">中酸性侵入体</text>
      <text x="107" y="64" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">+ + + + + +</text>
      <text x="107" y="88" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">SiO₂、Fe、Al、金属、热液 →</text>

      <rect x="195" y="16" width="108" height="106" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="249" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-brown)">内矽卡岩</text>
      <text x="249" y="68" text-anchor="middle" font-size="10" fill="var(--svg-text)">交代侵入岩</text>
      <text x="249" y="86" text-anchor="middle" font-size="10" fill="var(--svg-muted)">钙铝榴石/辉石</text>

      <rect x="303" y="16" width="112" height="106" fill="var(--svg-green-soft)" stroke="var(--svg-green)"/>
      <text x="359" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-green)">外矽卡岩(主矿)</text>
      <text x="359" y="68" text-anchor="middle" font-size="10" fill="var(--svg-text)">交代碳酸盐岩</text>
      <text x="359" y="86" text-anchor="middle" font-size="10" fill="var(--svg-muted)">钙铁榴石/磁铁矿</text>

      <rect x="415" y="16" width="205" height="106" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="517" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-blue)">碳酸盐岩围岩（大理岩化）</text>
      <text x="517" y="64" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">灰岩→钙矽卡岩 ｜ 白云岩→镁矽卡岩</text>
      <text x="517" y="88" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">← CaO、MgO、CO₂ 双向扩散</text>

      <text x="303" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-text)">↑ 原侵入接触面（双交代作用：渗滤 + 扩散）</text>

      <!-- 下部：两期五阶段时间轴 -->
      <rect x="20" y="138" width="600" height="132" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="320" y="160" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">成矿过程：两期五阶段（温度由高到低：800℃ → &lt;200℃）</text>
      <!-- 大括号标签 -->
      <rect x="34" y="170" width="336" height="20" rx="4" fill="var(--svg-amber-soft)"/>
      <text x="202" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-brown)">第一期：矽卡岩期（无石英或极少）</text>
      <rect x="380" y="170" width="226" height="20" rx="4" fill="var(--svg-blue-soft)"/>
      <text x="493" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-blue)">第二期：石英-硫化物期（大量石英）</text>
      <!-- 五个阶段卡片 -->
      <rect x="34" y="196" width="106" height="62" rx="6" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <text x="87" y="213" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-text)">① 干矽卡岩</text>
      <text x="87" y="228" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">800~500℃</text>
      <text x="87" y="244" text-anchor="middle" font-size="9.2" fill="var(--svg-red)">石榴子石/辉石·无矿</text>

      <rect x="149" y="196" width="106" height="62" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="202" y="213" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-brown)">② 湿矽卡岩</text>
      <text x="202" y="228" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">500~400℃</text>
      <text x="202" y="244" text-anchor="middle" font-size="9.2" fill="var(--svg-brown)">绿帘/阳起·磁铁矿</text>

      <rect x="264" y="196" width="106" height="62" rx="6" fill="var(--svg-green-soft)" stroke="var(--svg-green)"/>
      <text x="317" y="213" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-green)">③ 氧化物阶段</text>
      <text x="317" y="228" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">400~300℃</text>
      <text x="317" y="244" text-anchor="middle" font-size="9.2" fill="var(--svg-green)">白钨矿/锡石/赤铁矿</text>

      <rect x="380" y="196" width="108" height="62" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="434" y="213" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-blue)">④ 早硫化物</text>
      <text x="434" y="228" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">300~200℃</text>
      <text x="434" y="244" text-anchor="middle" font-size="9.2" fill="var(--svg-blue)">Fe-Cu/Mo/Bi硫化物</text>

      <rect x="498" y="196" width="108" height="62" rx="6" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)"/>
      <text x="552" y="213" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-purple)">⑤ 晚硫化物</text>
      <text x="552" y="228" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">&lt;200℃</text>
      <text x="552" y="244" text-anchor="middle" font-size="9.2" fill="var(--svg-purple)">Pb-Zn/方解石/萤石</text>
    </svg>`
  },

  'fig-ch6-porphyry': {
    title: '斑岩型铜（钼）矿床同心蚀变与矿化分带模式',
    source: '据第6章-3斑岩型矿床 P57–P64（芮宗瑶等，1995）绘制',
    caption: '蚀变由内向外：钾化带 → 绢英岩化带 → 泥化带 → 青磐岩化带。最富的工业矿壳主要位于“钾化带外侧与绢英岩化带内”。',
    svg: `<svg viewBox="0 0 640 278" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="278" rx="8" fill="var(--svg-bg)"/>
      <!-- 青磐岩化带 -->
      <ellipse cx="220" cy="186" rx="194" ry="118" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6"/>
      <rect x="20" y="22" width="600" height="28" fill="var(--svg-bg)"/>
      <text x="220" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-green)">青磐岩化带（绿帘石+绿泥石+方解石）· 黄铁矿壳外</text>
      <!-- 泥化带 -->
      <ellipse cx="220" cy="196" rx="146" ry="92" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.4"/>
      <text x="220" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-purple)">泥化带（高岭石+蒙脱石）· 300~100℃</text>
      <!-- 绢英岩化带（矿壳！） -->
      <ellipse cx="220" cy="206" rx="102" ry="66" fill="var(--svg-amber-soft)" stroke="var(--svg-red)" stroke-width="2.4" stroke-dasharray="6,3"/>
      <text x="220" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-red)">绢英岩化带（主矿壳！）</text>
      <text x="220" y="174" text-anchor="middle" font-size="9.5" fill="var(--svg-brown)">石英+绢云母+黄铁矿 · ~420℃</text>
      <!-- 钾化带 -->
      <ellipse cx="220" cy="218" rx="56" ry="38" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.5"/>
      <text x="220" y="214" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-red)">钾化核</text>
      <text x="220" y="229" text-anchor="middle" font-size="9" fill="var(--svg-text)">钾长石/黑云母</text>
      <text x="220" y="242" text-anchor="middle" font-size="8.6" fill="var(--svg-muted)">600~700℃</text>
      <!-- 地表线 -->
      <line x1="20" y1="54" x2="420" y2="54" stroke="var(--svg-stroke-strong)" stroke-width="2"/>
      <text x="220" y="45" text-anchor="middle" font-size="11" fill="var(--svg-muted)">地表（成矿深度大多 2 ~ 5 km）</text>
      <!-- 裁掉底部溢出 -->
      <rect x="0" y="260" width="640" height="20" fill="var(--svg-bg)"/>

      <!-- 右侧矿化对应表 -->
      <rect x="434" y="46" width="188" height="206" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="528" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">由内向外矿化分带</text>
      <text x="446" y="94" font-size="10.8" fill="var(--svg-red)"><tspan font-weight="700">① 低品位核</tspan>（钾化内）：</text>
      <text x="456" y="110" font-size="10" fill="var(--svg-muted)">辉钼矿 ± 黄铜矿</text>
      <text x="446" y="134" font-size="10.8" fill="var(--svg-brown)"><tspan font-weight="700">② 主矿壳</tspan>（钾外~绢英内）：</text>
      <text x="456" y="150" font-size="10" fill="var(--svg-muted)">辉钼矿+黄铜矿+斑铜矿</text>
      <text x="446" y="174" font-size="10.8" fill="var(--svg-purple)"><tspan font-weight="700">③ 黄铁矿壳</tspan>（绢英~泥化）：</text>
      <text x="456" y="190" font-size="10" fill="var(--svg-muted)">黄铁矿 + 黄铜矿</text>
      <text x="446" y="214" font-size="10.8" fill="var(--svg-green)"><tspan font-weight="700">④ 低黄铁矿壳</tspan>（青磐外）：</text>
      <text x="456" y="230" font-size="10" fill="var(--svg-muted)">Pb-Zn、Au-Ag、硫砷铜矿</text>
    </svg>`
  },

  'fig-ch6-wolfram': {
    title: '石英脉型黑钨矿床“五层楼”垂向分带模式（赣南）',
    source: '据复习总结 Slide 12 & 第6章-4 P16–P17（作业五必考）绘制',
    caption: '自上而下五层：微脉带（线脉带，<1cm，找矿标志）→ 细脉带（1~5cm）→ 中脉带（5~10cm）→ 大脉带（>50cm，最富）→ 稀疏大脉/尖灭带（进花岗岩）。',
    svg: `<svg viewBox="0 0 640 318" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="318" rx="8" fill="var(--svg-bg)"/>
      <!-- 围岩（变质砂岩/板岩） -->
      <rect x="16" y="18" width="224" height="224" fill="var(--svg-slate-soft)" stroke="var(--svg-stroke-strong)"/>
      <!-- 下部花岗岩 -->
      <path d="M16,242 Q128,214 240,242 L240,300 L16,300 Z" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="128" y="276" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-red)">隐伏花岗岩体</text>
      <text x="128" y="292" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">(+ + + 云英岩帽)</text>
      <!-- 五层脉形 -->
      <!-- I 微脉 -->
      <g stroke="var(--svg-text)" stroke-width="1">
        <line x1="48" y1="22" x2="46" y2="62"/><line x1="70" y1="20" x2="70" y2="62"/><line x1="92" y1="23" x2="90" y2="62"/>
        <line x1="114" y1="20" x2="116" y2="62"/><line x1="138" y1="22" x2="136" y2="62"/><line x1="160" y1="20" x2="162" y2="62"/>
        <line x1="184" y1="23" x2="182" y2="62"/><line x1="206" y1="21" x2="208" y2="62"/>
      </g>
      <!-- II 细脉 -->
      <g stroke="var(--svg-blue)" stroke-width="2">
        <line x1="54" y1="62" x2="58" y2="108"/><line x1="86" y1="62" x2="86" y2="108"/><line x1="118" y1="62" x2="116" y2="108"/>
        <line x1="148" y1="62" x2="150" y2="108"/><line x1="178" y1="62" x2="176" y2="108"/><line x1="204" y1="62" x2="200" y2="108"/>
      </g>
      <!-- III 中脉 -->
      <g stroke="var(--svg-amber)" stroke-width="4.2">
        <line x1="68" y1="108" x2="72" y2="156"/><line x1="128" y1="108" x2="128" y2="156"/><line x1="186" y1="108" x2="182" y2="156"/>
      </g>
      <!-- IV 大脉 -->
      <g stroke="var(--svg-red)" stroke-width="8.5">
        <line x1="92" y1="156" x2="96" y2="206"/><line x1="166" y1="156" x2="162" y2="206"/>
      </g>
      <!-- V 稀疏尖灭 -->
      <polygon points="92,206 100,206 97,248" fill="var(--svg-red)"/>
      <polygon points="162,206 170,206 165,246" fill="var(--svg-red)"/>

      <!-- 水平分隔虚线与右侧两行说明（留足右边距） -->
      <line x1="240" y1="62" x2="624" y2="62" stroke="var(--svg-stroke)" stroke-dasharray="4,3"/>
      <line x1="240" y1="108" x2="624" y2="108" stroke="var(--svg-stroke)" stroke-dasharray="4,3"/>
      <line x1="240" y1="156" x2="624" y2="156" stroke="var(--svg-stroke)" stroke-dasharray="4,3"/>
      <line x1="240" y1="206" x2="624" y2="206" stroke="var(--svg-stroke)" stroke-dasharray="4,3"/>

      <text x="252" y="37" font-size="12" font-weight="700" fill="var(--svg-text)">Ⅰ 微脉带（线脉带） · &lt; 1 cm</text>
      <text x="266" y="54" font-size="10.8" fill="var(--svg-muted)">无工业价值，重要的深部找矿标志</text>

      <text x="252" y="81" font-size="12" font-weight="700" fill="var(--svg-blue)">Ⅱ 细脉带 · 1~5 cm（少数 10 cm）</text>
      <text x="266" y="99" font-size="10.8" fill="var(--svg-muted)">具一定工业价值，向下渐变加宽</text>

      <text x="252" y="128" font-size="12" font-weight="700" fill="var(--svg-brown)">Ⅲ 中脉带 · 5~10 cm（个别 50 cm）</text>
      <text x="266" y="146" font-size="10.8" fill="var(--svg-muted)">平行排列，具重要工业开采价值</text>

      <text x="252" y="177" font-size="12.5" font-weight="800" fill="var(--svg-red)">Ⅳ 大脉带 · &gt; 50 cm（可超 1 m）</text>
      <text x="266" y="196" font-size="10.8" fill="var(--svg-text)">矿床主力矿体，最具工业开采价值</text>

      <text x="252" y="226" font-size="12" font-weight="700" fill="var(--svg-purple)">Ⅴ 稀疏大脉带（尖灭带）</text>
      <text x="266" y="244" font-size="10.8" fill="var(--svg-muted)">进入花岗岩体，脉幅变稀变窄直至尖灭</text>

      <rect x="252" y="256" width="372" height="44" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="438" y="274" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-brown)">找矿应用：地表见微脉 / 细脉带</text>
      <text x="438" y="291" text-anchor="middle" font-size="10.6" fill="var(--svg-brown)">→ 向深部钻探追大脉 + 岩体顶部“地下室”云英岩</text>
    </svg>`
  },

  'fig-ch6-epithermal': {
    title: '斑岩型 — 高硫化(HS) — 低硫化(LS) 成因联系与深部找矿',
    source: '据第6章-5浅成低温热液矿床 P57–P62（作业五）绘制',
    caption: '温度 <150~300℃，深度 1~2 km。高硫化紧邻火山机构与斑岩顶部，靠岩浆 SO₂ 歧化产强酸；低硫化偏向外围，以大气降水对流为主。',
    svg: `<svg viewBox="0 0 640 278" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="278" rx="8" fill="var(--svg-bg)"/>
      <!-- 地表与火山 -->
      <path d="M20,90 L130,90 L205,36 L250,36 L330,90 L620,90 L620,260 L20,260 Z" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke-strong)"/>
      <!-- 深部斑岩体 -->
      <path d="M120,260 L155,190 Q227,168 300,190 L335,260 Z" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="2"/>
      <text x="227" y="226" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-red)">斑岩型 Cu-(Mo-Au)</text>
      <text x="227" y="244" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">深 2~5 km · 高盐度岩浆流体</text>
      <!-- 高硫化矿体 -->
      <ellipse cx="227" cy="108" rx="54" ry="26" fill="var(--svg-amber-soft)" stroke="var(--svg-red)" stroke-width="2"/>
      <text x="227" y="104" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-red)">高硫化型 (HS)</text>
      <text x="227" y="120" text-anchor="middle" font-size="9.5" fill="var(--svg-brown)">多孔石英+明矾石</text>
      <!-- 上升 SO2 箭头 -->
      <line x1="227" y1="176" x2="227" y2="138" stroke="var(--svg-red)" stroke-width="2.5"/>
      <polygon points="227,132 222,142 232,142" fill="var(--svg-red)"/>
      <text x="240" y="160" font-size="9.8" font-weight="700" fill="var(--svg-red)">SO₂ 歧化→H₂SO₄+H₂S</text>
      <!-- 低硫化脉体（右侧远端） -->
      <path d="M475,92 L462,170 L452,172 L463,92 Z" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.8"/>
      <path d="M510,92 L525,165 L515,168 L500,92 Z" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.8"/>
      <rect x="404" y="176" width="184" height="62" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="496" y="198" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-blue)">低硫化型 (LS)</text>
      <text x="496" y="214" text-anchor="middle" font-size="9.6" fill="var(--svg-text)">近中性还原 · 大气降水为主</text>
      <text x="496" y="229" text-anchor="middle" font-size="9.6" fill="var(--svg-muted)">冰长石+绢云母+银金矿/悦洋</text>
      <!-- 天水循环箭头 -->
      <path d="M404,96 Q388,136 446,136" fill="none" stroke="var(--svg-blue)" stroke-width="1.6" stroke-dasharray="4,2"/>
      <path d="M582,96 Q596,136 534,136" fill="none" stroke="var(--svg-blue)" stroke-width="1.6" stroke-dasharray="4,2"/>
      <text x="496" y="76" text-anchor="middle" font-size="10.5" fill="var(--svg-blue)">↓ 大气降水深循环 ↓</text>
      <!-- 紫金山标签 -->
      <rect x="30" y="114" width="122" height="50" rx="6" fill="var(--svg-surface)" stroke="var(--svg-amber)"/>
      <text x="91" y="135" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--svg-brown)">找矿（紫金山模式）</text>
      <text x="91" y="152" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">上金下铜 → 深部斑岩</text>
    </svg>`
  },

  'fig-ch6-stratabound': {
    title: '三大层控热液矿床（SEDEX / MVT / 卡林型）环境对比',
    source: '据复习总结 Slide 14（Giles & Nelson 1983; Cline et al. 2005）& 第6章-6绘制',
    caption: '同是受地层控制，成因大不同：SEDEX 靠海底同生断裂喷流；MVT 产稳定台地碳酸盐岩（无岩浆、低温高盐卤水）；卡林型金矿则有“与岩浆无关”与“与岩浆有关”两种学说。',
    svg: `<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="250" rx="8" fill="var(--svg-bg)"/>
      <!-- SEDEX -->
      <rect x="16" y="18" width="194" height="214" rx="10" fill="var(--svg-surface)" stroke="var(--svg-blue)" stroke-width="1.6"/>
      <text x="113" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-blue)">SEDEX 喷流沉积 Pb-Zn</text>
      <rect x="28" y="54" width="170" height="26" fill="var(--svg-blue-soft)"/>
      <text x="113" y="71" text-anchor="middle" font-size="9.8" fill="var(--svg-blue)">海底热卤水池（强还原）</text>
      <rect x="28" y="80" width="170" height="18" fill="var(--svg-slate-soft)"/>
      <text x="113" y="93" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-text)">重晶石层(上/侧) + Pb-Zn层</text>
      <line x1="113" y1="142" x2="113" y2="86" stroke="var(--svg-red)" stroke-width="3"/>
      <text x="113" y="158" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">容岩：碎屑岩/黑色页岩</text>
      <text x="113" y="176" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">控矿：同生断裂喷流</text>
      <text x="113" y="194" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">时间：同生/准同生</text>
      <text x="113" y="214" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-blue)">温度较高(~250℃)</text>

      <!-- MVT -->
      <rect x="223" y="18" width="194" height="214" rx="10" fill="var(--svg-surface)" stroke="var(--svg-green)" stroke-width="1.6"/>
      <text x="320" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-green)">MVT 密西西比河谷 Pb-Zn</text>
      <rect x="235" y="54" width="170" height="44" fill="var(--svg-green-soft)"/>
      <text x="320" y="73" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-green)">稳定地台 · 碳酸盐岩</text>
      <text x="320" y="89" text-anchor="middle" font-size="9.5" fill="var(--svg-text)">角砾/溶蚀孔洞充填交代</text>
      <path d="M242,118 L398,118" stroke="var(--svg-green)" stroke-width="3" stroke-dasharray="6,4"/>
      <text x="320" y="138" text-anchor="middle" font-size="10" fill="var(--svg-muted)">盆地热卤水长距离侧向运移 →</text>
      <text x="320" y="158" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">岩浆：<tspan font-weight="700">与岩浆活动无关</tspan></text>
      <text x="320" y="176" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">特点：品位低、规模大、埋浅</text>
      <text x="320" y="194" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">时间：后生（成岩后）</text>
      <text x="320" y="214" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-green)">低温高盐油田卤水</text>

      <!-- Carlin -->
      <rect x="430" y="18" width="194" height="214" rx="10" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="527" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-brown)">卡林型（微细浸染）Au</text>
      <rect x="442" y="54" width="170" height="44" fill="var(--svg-amber-soft)"/>
      <text x="527" y="73" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-brown)">薄层碳酸盐/碳质细碎屑</text>
      <text x="527" y="89" text-anchor="middle" font-size="9.5" fill="var(--svg-text)">“看不见的金”(晶格/微米级)</text>
      <rect x="442" y="106" width="80" height="32" rx="4" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <text x="482" y="120" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--svg-text)">无岩浆热液说</text>
      <text x="482" y="132" text-anchor="middle" font-size="8.6" fill="var(--svg-muted)">Giles&amp;Nelson</text>
      <rect x="532" y="106" width="80" height="32" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="572" y="120" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--svg-red)">岩浆热液说</text>
      <text x="572" y="132" text-anchor="middle" font-size="8.6" fill="var(--svg-muted)">Cline, 2005</text>
      <text x="527" y="158" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">元素组合：Au-As-Sb-Hg-Tl</text>
      <text x="527" y="176" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">蚀变：去碳酸盐化/硅化/粘土</text>
      <text x="527" y="194" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">我国代表：黔西南/滇黔桂</text>
      <text x="527" y="214" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-brown)">中低温 · 常伴雄黄/雌黄</text>
    </svg>`
  },

  'fig-ch7-supergene': {
    title: '原生硫化物矿床表生氧化与次生富集垂直分带',
    source: '据第7章风化矿床 P44–P58 绘制',
    caption: '以“潜水面”为界：上方渗透氧化形成铁帽（褐铁矿多孔蜂窝状）与碳酸盐/氧化矿物（孔雀石/蓝铜矿/赤铜矿）；下方流动带交代原生硫化物形成次生富集带（辉铜矿/铜蓝，品位可高几至十几倍！）。',
    svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="280" rx="8" fill="var(--svg-bg)"/>
      <!-- 左侧矿体剖面四带 -->
      <rect x="24" y="24" width="210" height="54" rx="4" fill="var(--svg-brown-soft)" stroke="var(--svg-brown)" stroke-width="1.6"/>
      <text x="129" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-brown)">① 氧化淋滤带（铁帽）</text>
      <text x="129" y="66" text-anchor="middle" font-size="10" fill="var(--svg-text)">多孔蜂窝 · 淋滤流失</text>

      <rect x="24" y="78" width="210" height="62" rx="4" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6"/>
      <text x="129" y="105" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-green)">② 氧化带（渗透带）</text>
      <text x="129" y="123" text-anchor="middle" font-size="10" fill="var(--svg-text)">富氧 · 硫酸盐/碳酸盐/氧化物</text>

      <!-- 潜水面 -->
      <line x1="14" y1="140" x2="624" y2="140" stroke="var(--svg-blue)" stroke-width="2.4" stroke-dasharray="8,4"/>
      <rect x="520" y="128" width="96" height="22" rx="11" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="568" y="143" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-blue)">潜水面</text>

      <rect x="24" y="140" width="210" height="60" rx="4" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)" stroke-width="1.6"/>
      <text x="129" y="166" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-purple)">③ 次生硫化物富集带</text>
      <text x="129" y="184" text-anchor="middle" font-size="10" fill="var(--svg-text)">流动带 · 缺氧 · 交代富集</text>

      <rect x="24" y="200" width="210" height="58" rx="4" fill="var(--svg-slate-soft)" stroke="var(--svg-stroke-strong)" stroke-width="1.6"/>
      <text x="129" y="226" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">④ 原生硫化物带</text>
      <text x="129" y="244" text-anchor="middle" font-size="10" fill="var(--svg-muted)">停滞带 · 几乎未受风化</text>

      <!-- 右侧标志金属矿物 -->
      <rect x="254" y="24" width="256" height="54" rx="6" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="266" y="46" font-size="11.2" font-weight="700" fill="var(--svg-brown)">标志：褐铁矿、赤铁矿、针铁矿（+残留金）</text>
      <text x="266" y="65" font-size="10" fill="var(--svg-muted)">方孔=黄铁矿；箱格=方铅矿；箔片=辉钼矿</text>

      <rect x="254" y="84" width="256" height="50" rx="6" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="266" y="106" font-size="11.2" font-weight="700" fill="var(--svg-green)">标志：孔雀石、蓝铜矿、赤铜矿、自然铜</text>
      <text x="266" y="124" font-size="10" fill="var(--svg-muted)">另有铅矾、白铅矿、菱锌矿、硅孔雀石</text>

      <rect x="254" y="148" width="256" height="48" rx="6" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="266" y="169" font-size="11.2" font-weight="700" fill="var(--svg-purple)">标志：辉铜矿(Cu₂S)、铜蓝(CuS)、斑铜矿</text>
      <text x="266" y="186" font-size="10" fill="var(--svg-muted)">银富集：辉银矿(Ag₂S)、自然银、深/淡红银矿</text>

      <rect x="254" y="204" width="256" height="54" rx="6" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="266" y="227" font-size="11.2" font-weight="700" fill="var(--svg-text)">标志：黄铜矿、黄铁矿、闪锌矿、方铅矿</text>
      <text x="266" y="246" font-size="10" fill="var(--svg-muted)">原生硫化物矿石，品位稳定代表原矿水平</text>
    </svg>`
  },

  'fig-ch8-sedimentary': {
    title: '海相胶体化学沉积铁矿四相分带（Eh / pH 控制）',
    source: '据复习总结 Slide 15 & 第8章沉积矿床 P39–P45 绘制',
    caption: '从近岸浅水富氧到深海停滞强还原：氧化物相（赤铁/褐铁矿）→ 硅酸盐相（海绿石/鲕绿泥石）→ 碳酸盐相（菱铁矿）→ 硫化物相（黄铁矿/白铁矿）。',
    svg: `<svg viewBox="0 0 640 258" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="258" rx="8" fill="var(--svg-bg)"/>
      <!-- 海平面 -->
      <line x1="80" y1="54" x2="620" y2="54" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="580" y="45" text-anchor="end" font-size="11" fill="var(--svg-blue)">海平面（电解质促 Fe 胶体聚沉）</text>
      <!-- 陆地斜坡海底 -->
      <path d="M20,30 L90,54 L205,108 L355,152 L505,190 L620,196 L620,240 L20,240 Z" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke-strong)" stroke-width="1.5"/>
      <!-- 氧化-还原界面 -->
      <line x1="210" y1="112" x2="620" y2="112" stroke="var(--svg-red)" stroke-width="1.6" stroke-dasharray="6,4"/>
      <text x="540" y="104" font-size="10.2" font-weight="700" fill="var(--svg-green)">氧化带 (O₂)</text>
      <text x="540" y="128" font-size="10.2" font-weight="700" fill="var(--svg-purple)">还原带 (H₂S)</text>
      <!-- 四相标签 -->
      <rect x="66" y="76" width="118" height="58" rx="6" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="125" y="96" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--svg-red)">① 氧化物相</text>
      <text x="125" y="112" text-anchor="middle" font-size="9.6" fill="var(--svg-text)">Eh &gt; 0.2</text>
      <text x="125" y="126" text-anchor="middle" font-size="9.3" fill="var(--svg-muted)">赤铁矿/褐铁矿</text>

      <rect x="196" y="126" width="124" height="58" rx="6" fill="var(--svg-green-soft)" stroke="var(--svg-green)"/>
      <text x="258" y="146" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--svg-green)">② 硅酸盐相</text>
      <text x="258" y="162" text-anchor="middle" font-size="9.6" fill="var(--svg-text)">Eh 0.2 ~ 0.1</text>
      <text x="258" y="176" text-anchor="middle" font-size="9.3" fill="var(--svg-muted)">海绿石/鲕绿泥石</text>

      <rect x="334" y="164" width="128" height="58" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="398" y="184" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--svg-brown)">③ 碳酸盐相</text>
      <text x="398" y="200" text-anchor="middle" font-size="9.6" fill="var(--svg-text)">Eh 0 ~ -0.3</text>
      <text x="398" y="214" text-anchor="middle" font-size="9.3" fill="var(--svg-muted)">菱铁矿/粘土岩</text>

      <rect x="476" y="182" width="132" height="54" rx="6" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)"/>
      <text x="542" y="201" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--svg-purple)">④ 硫化物相</text>
      <text x="542" y="216" text-anchor="middle" font-size="9.5" fill="var(--svg-text)">Eh -0.3~-0.5</text>
      <text x="542" y="229" text-anchor="middle" font-size="9.2" fill="var(--svg-muted)">黄铁矿/黑色页岩</text>

      <text x="28" y="22" font-size="10.5" font-weight="700" fill="var(--svg-brown)">近岸 Fe³⁺ 输入</text>
      <text x="36" y="232" font-size="10" fill="var(--svg-muted)">我国代表：华北“宣龙式”（中元古代长城群）、华南“宁乡式”（泥盆系）</text>
    </svg>`
  },

  'fig-ch9-bif': {
    title: 'BIF（条带状铁建造）两大类型成矿模式对比',
    source: '据复习总结 Slide 16 & 第9章变质矿床 PDF 绘制',
    caption: '我国变质铁矿占总铁矿储量 60%（鞍山-本溪型/弓长岭）。苏必利尔型偏近岸陆棚、中-弱碱性、远离火山、规模巨大；阿尔戈马型偏海盆中心火山喷气、强酸性、伴火山岩。',
    svg: `<svg viewBox="0 0 640 246" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="246" rx="8" fill="var(--svg-bg)"/>
      <!-- 顶部方向条 -->
      <text x="110" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">← 近岸方向（陆地径流水）</text>
      <text x="320" y="26" text-anchor="middle" font-size="11" fill="var(--svg-muted)">成矿物质搬运方向 ←</text>
      <text x="530" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-red)">海盆中心（海底火山喷气）→</text>
      <!-- 主剖面 -->
      <rect x="20" y="38" width="210" height="150" rx="6" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.5"/>
      <text x="125" y="64" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-red)">苏必利尔型 BIF</text>
      <text x="125" y="84" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">中-弱碱性水环境</text>
      <text x="125" y="106" text-anchor="middle" font-size="10" fill="var(--svg-muted)">稳定大陆架浅海碎屑-碳酸盐</text>
      <text x="125" y="126" text-anchor="middle" font-size="10" fill="var(--svg-muted)">与火山岩无直接联系</text>
      <text x="125" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-red)">规模巨大（世界2/3铁矿）</text>
      <text x="125" y="170" text-anchor="middle" font-size="9.8" fill="var(--svg-text)">哈默斯利 / 米纳斯吉拉斯</text>

      <rect x="230" y="38" width="180" height="150" rx="6" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <text x="320" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-brown)">酸碱交替水环境</text>
      <text x="320" y="106" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">过渡沉积-条带分异</text>
      <line x1="248" y1="126" x2="392" y2="126" stroke="var(--svg-text)" stroke-width="3"/>
      <line x1="248" y1="136" x2="392" y2="136" stroke="var(--svg-red)" stroke-width="3"/>
      <line x1="248" y1="146" x2="392" y2="146" stroke="var(--svg-text)" stroke-width="3"/>
      <text x="320" y="168" text-anchor="middle" font-size="9.8" fill="var(--svg-muted)">铁质(暗)与硅质(亮)韵律条带</text>

      <rect x="410" y="38" width="210" height="150" rx="6" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.5"/>
      <text x="515" y="64" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-green)">阿尔戈马型 BIF</text>
      <text x="515" y="84" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">强酸性水环境</text>
      <text x="515" y="106" text-anchor="middle" font-size="10" fill="var(--svg-muted)">绿岩带 / 海相火山岩系</text>
      <text x="515" y="126" text-anchor="middle" font-size="10" fill="var(--svg-muted)">紧密伴生海底火山喷气</text>
      <text x="515" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-green)">规模偏小、延伸较短</text>
      <text x="515" y="170" text-anchor="middle" font-size="9.8" fill="var(--svg-text)">我国鞍本/弓长岭（具特征）</text>

      <rect x="20" y="200" width="600" height="32" rx="6" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="320" y="220" text-anchor="middle" font-size="10.8" fill="var(--svg-text)"><tspan font-weight="700">本质：</tspan>前寒武纪受区域变质作用改造的沉积铁建造，属典型<tspan font-weight="700">受变质矿床</tspan>（工业用途仍为铁矿）</text>
    </svg>`
  },

  'fig-ch10-tectonics': {
    title: '板块构造背景与典型矿床空间对应关系',
    source: '据复习总结 Slide 17 & 第10章区域成矿研究2绘制',
    caption: '考场论述“板块构造与成矿作用”神图！顺着大陆热点→洋弧→弧后→陆弧→弧后伸展依次作答，覆盖斑岩、VMS、浅成低温、造山金、卡林、SEDEX、W-Sn。',
    svg: `<svg viewBox="0 0 640 264" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="264" rx="8" fill="var(--svg-bg)"/>
      <!-- 6 栏构造单元 -->
      <rect x="14" y="16" width="96" height="156" rx="8" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="62" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-red)">大陆热点</text>
      <text x="62" y="54" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Hot Spot</text>
      <text x="62" y="84" text-anchor="middle" font-size="10" fill="var(--svg-text)">IOCG 铁氧化物</text>
      <text x="62" y="102" text-anchor="middle" font-size="10" fill="var(--svg-text)">Cu-Au</text>
      <text x="62" y="122" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-red)">W-Sn</text>
      <text x="62" y="142" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">(裂谷 Cu-Ni)</text>

      <rect x="117" y="16" width="98" height="156" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="166" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-brown)">大洋岛弧</text>
      <text x="166" y="54" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Oceanic Arc</text>
      <text x="166" y="84" text-anchor="middle" font-size="10" fill="var(--svg-text)">浅成低温 Au</text>
      <text x="166" y="104" text-anchor="middle" font-size="10" fill="var(--svg-text)">斑岩 Cu-Au</text>
      <text x="166" y="122" text-anchor="middle" font-size="10" fill="var(--svg-muted)">(±矽卡岩)</text>
      <text x="166" y="142" text-anchor="middle" font-size="9.5" fill="var(--svg-text)">碱性岩斑岩</text>

      <rect x="222" y="16" width="92" height="156" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="268" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-blue)">弧后盆地</text>
      <text x="268" y="54" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Back Arc</text>
      <text x="268" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-blue)">VMS</text>
      <text x="268" y="114" text-anchor="middle" font-size="9.8" fill="var(--svg-text)">火山喷流</text>
      <text x="268" y="132" text-anchor="middle" font-size="9.8" fill="var(--svg-text)">Cu-Au-Pb-Zn</text>

      <rect x="321" y="16" width="92" height="156" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)"/>
      <text x="367" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-green)">增生地体</text>
      <text x="367" y="54" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Accreted</text>
      <text x="367" y="96" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-green)">造山型 Au</text>
      <text x="367" y="116" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">逆冲/挤压带</text>
      <text x="367" y="134" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">蛇绿岩 Cr</text>

      <rect x="420" y="16" width="102" height="156" rx="8" fill="var(--svg-purple-soft)" stroke="var(--svg-purple)"/>
      <text x="471" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-purple)">大陆弧</text>
      <text x="471" y="54" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Cont. Arc</text>
      <text x="471" y="82" text-anchor="middle" font-size="10" fill="var(--svg-text)">浅成低温 Au</text>
      <text x="471" y="100" text-anchor="middle" font-size="10" fill="var(--svg-text)">斑岩 Cu-(Mo)</text>
      <text x="471" y="118" text-anchor="middle" font-size="10" fill="var(--svg-text)">矽卡岩矿床</text>
      <text x="471" y="138" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-red)">内带 W-Sn</text>

      <rect x="529" y="16" width="97" height="156" rx="8" fill="var(--svg-slate-soft)" stroke="var(--svg-stroke-strong)"/>
      <text x="577" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">弧后伸展</text>
      <text x="577" y="54" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Extension</text>
      <text x="577" y="82" text-anchor="middle" font-size="10" fill="var(--svg-text)">热泉浅成 Au</text>
      <text x="577" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-brown)">卡林型 Au</text>
      <text x="577" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-blue)">SEDEX</text>
      <text x="577" y="142" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">砂金砾岩 Au</text>

      <!-- 底部岩石圈示意条 -->
      <rect x="14" y="184" width="612" height="32" rx="6" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="320" y="205" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-blue)">地壳 / 岩石圈地幔（俯冲挤压带 vs 伸展拉张裂谷断裂控岩控矿）</text>
      <rect x="14" y="220" width="612" height="28" rx="6" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="320" y="239" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--svg-red)">软流圈上涌 / 地幔柱提供热动力与深源成矿物质</text>
    </svg>`
  },

  // 补充 6 张精简但高价值的原理图，覆盖 Ch4-1、Ch6-4中温金、Ch6-6层控、Ch7风化壳、Ch11保存
  'fig-ch4-mf': {
    title: '超镁铁-镁铁岩 M/F 镁铁比值与成矿专属性',
    source: '据第4章-1岩浆矿床概论 P25–P31 绘制',
    caption: '记忆口诀：“铬最镁（6.5~15），铜镍居中（2~6.5），钒钛最铁（0~2）”。定性看岩石类型，定量看 M/F（或 m/f）比值！',
    svg: `<svg viewBox="0 0 640 180" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="180" rx="8" fill="var(--svg-bg)"/>
      <text x="320" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">镁铁比值 M/F = N(MgO) / [N(FeO)+2N(Fe₂O₃)+N(MnO)+N(NiO)]</text>
      <!-- 色阶横条 -->
      <rect x="30" y="54" width="188" height="44" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="124" y="73" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-brown)">M/F = 6.5 ~ 15</text>
      <text x="124" y="90" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">高镁 · 铬铁矿（Cr）</text>

      <rect x="226" y="54" width="188" height="44" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6"/>
      <text x="320" y="73" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-green)">M/F = 2 ~ 6.5</text>
      <text x="320" y="90" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">中镁 · Cu-Ni-PGE</text>

      <rect x="422" y="54" width="188" height="44" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
      <text x="516" y="73" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-blue)">M/F = 0 ~ 2</text>
      <text x="516" y="90" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">高铁 · 钒钛磁铁矿</text>

      <text x="124" y="122" text-anchor="middle" font-size="10.8" fill="var(--svg-muted)">纯橄岩 / 斜辉橄榄岩</text>
      <text x="124" y="140" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-brown)">例：西藏罗布莎</text>
      <text x="320" y="122" text-anchor="middle" font-size="10.8" fill="var(--svg-muted)">橄榄岩-辉石岩(含斜长石)</text>
      <text x="320" y="140" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-green)">例：甘肃金川</text>
      <text x="516" y="122" text-anchor="middle" font-size="10.8" fill="var(--svg-muted)">辉长岩-斜长岩层状岩体</text>
      <text x="516" y="140" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-blue)">例：四川攀枝花</text>
      <text x="320" y="164" text-anchor="middle" font-size="10" fill="var(--svg-muted)">注：另一类碱性岩/碳酸岩杂岩体（霞石正长岩）专产 Nb-Ta-REE（例：白云鄂博）</text>
    </svg>`
  },

  'fig-ch6-alteration': {
    title: '热液围岩蚀变温压与类型速查谱系',
    source: '据第6章-1 & 第6章-4高中温热液矿床绘制',
    caption: '看蚀变就能反推温度和矿种！高温找云英岩/钠长石/电气石，中温找绢云母/黄铁绢英岩/绿泥石，浅成低温看明矾石（HS）还是冰长石（LS）。',
    svg: `<svg viewBox="0 0 640 198" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="198" rx="8" fill="var(--svg-bg)"/>
      <text x="320" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">热液温度降低方向 → 围岩蚀变与特征矿种对应</text>
      <rect x="20" y="44" width="142" height="132" rx="8" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="91" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-red)">超高温/高温</text>
      <text x="91" y="84" text-anchor="middle" font-size="10" fill="var(--svg-muted)">700 ~ 300℃</text>
      <text x="91" y="108" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">矽卡岩化</text>
      <text x="91" y="126" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">云英岩化 / 钾化</text>
      <text x="91" y="144" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">钠长石化/电气石化</text>
      <text x="91" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-red)">Fe / W / Sn / Mo / Nb-Ta</text>

      <rect x="174" y="44" width="142" height="132" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="245" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-brown)">中温热液</text>
      <text x="245" y="84" text-anchor="middle" font-size="10" fill="var(--svg-muted)">300 ~ 200℃</text>
      <text x="245" y="108" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">黄铁绢英岩化</text>
      <text x="245" y="126" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">绢云母化 / 硅化</text>
      <text x="245" y="144" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">绿泥石化/青磐岩化</text>
      <text x="245" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-brown)">Au / Cu / Pb-Zn (玲珑/焦家)</text>

      <rect x="328" y="44" width="142" height="132" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="399" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-blue)">浅成低温 (HS)</text>
      <text x="399" y="84" text-anchor="middle" font-size="10" fill="var(--svg-muted)">&lt;300℃，强酸性</text>
      <text x="399" y="108" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">多孔状石英</text>
      <text x="399" y="126" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">明矾石化 / 地开石</text>
      <text x="399" y="144" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">高级泥化蚀变</text>
      <text x="399" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-blue)">Au-Cu (紫金山)</text>

      <rect x="482" y="44" width="138" height="132" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)"/>
      <text x="551" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-green)">浅成低温 (LS)</text>
      <text x="551" y="84" text-anchor="middle" font-size="10" fill="var(--svg-muted)">&lt;300℃，近中性</text>
      <text x="551" y="108" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">冰长石化 + 硅化</text>
      <text x="551" y="126" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">玉髓 / 伊利石</text>
      <text x="551" y="144" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">碳酸盐化</text>
      <text x="551" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-green)">Au-Ag (悦洋/菱刈)</text>
    </svg>`
  },

  'fig-ch6-jiaoxibei': {
    title: '胶西北金矿“玲珑型 vs 焦家型”双模式示意',
    source: '据第6章-4高中温热液脉型矿床（实验九）绘制',
    caption: '记忆口诀：“玲珑石英大脉窄而富，焦家蚀变岩带厚而大”。两者受同一区域构造-岩浆热液系统控制，断裂规模与应力方式决定成矿形态。',
    svg: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="205" rx="8" fill="var(--svg-bg)"/>
      <!-- 玲珑型 -->
      <rect x="20" y="20" width="286" height="164" rx="10" fill="var(--svg-surface)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="163" y="46" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-brown)">玲珑型（石英脉型金矿）</text>
      <rect x="44" y="60" width="238" height="46" rx="6" fill="var(--svg-slate-soft)"/>
      <line x1="64" y1="100" x2="262" y2="66" stroke="var(--svg-amber)" stroke-width="7"/>
      <text x="163" y="128" text-anchor="middle" font-size="11" fill="var(--svg-text)">容矿：次级张性/张扭性裂隙</text>
      <text x="163" y="148" text-anchor="middle" font-size="11" fill="var(--svg-text)">方式：以<tspan font-weight="700">充填作用</tspan>为主，界线清楚</text>
      <text x="163" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-brown)">特点：脉幅较窄、品位较富、石英大脉</text>

      <!-- 焦家型 -->
      <rect x="334" y="20" width="286" height="164" rx="10" fill="var(--svg-surface)" stroke="var(--svg-blue)" stroke-width="1.6"/>
      <text x="477" y="46" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-blue)">焦家型（破碎带蚀变岩型金矿）</text>
      <rect x="358" y="60" width="238" height="46" rx="6" fill="var(--svg-slate-soft)"/>
      <path d="M366,92 L588,68 L590,94 L368,104 Z" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-dasharray="4,2"/>
      <circle cx="410" cy="92" r="2.5" fill="var(--svg-red)"/><circle cx="445" cy="87" r="2.5" fill="var(--svg-red)"/>
      <circle cx="485" cy="84" r="2.5" fill="var(--svg-red)"/><circle cx="530" cy="80" r="2.5" fill="var(--svg-red)"/>
      <text x="477" y="128" text-anchor="middle" font-size="11" fill="var(--svg-text)">容矿：主干断裂压扭性破碎带</text>
      <text x="477" y="148" text-anchor="middle" font-size="11" fill="var(--svg-text)">方式：以<tspan font-weight="700">交代作用</tspan>为主（黄铁绢英岩化）</text>
      <text x="477" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-blue)">特点：矿体厚大、规模巨大、渐变过渡</text>
    </svg>`
  },

  'fig-ch7-ree': {
    title: '风化壳剖面分带（离子吸附型稀土 / 红土型镍矿）',
    source: '据第7章风化矿床 P36–P43 绘制',
    caption: '离子吸附型稀土（残余型）主要富集在弱酸性的“完全风化带”；红土型硅酸镍（淋积型）富集在粘土带与残余土带。',
    svg: `<svg viewBox="0 0 640 218" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="218" rx="8" fill="var(--svg-bg)"/>
      <!-- 离子吸附稀土 -->
      <text x="165" y="26" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-brown)">离子吸附型稀土（残余矿床·南岭）</text>
      <rect x="24" y="38" width="282" height="36" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="165" y="61" text-anchor="middle" font-size="11" fill="var(--svg-text)">① 富铁残积层（弱酸·Fe(OH)₃胶体使吸附下降）</text>
      <rect x="24" y="76" width="282" height="44" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="2"/>
      <text x="165" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-brown)">② 完全风化带（★主含矿层）</text>
      <text x="165" y="112" text-anchor="middle" font-size="9.6" fill="var(--svg-text)">弱酸 · 高岭石/多水高岭石大量吸附 REE³⁺</text>
      <rect x="24" y="122" width="282" height="36" rx="4" fill="var(--svg-green-soft)" stroke="var(--svg-green)"/>
      <text x="165" y="145" text-anchor="middle" font-size="11" fill="var(--svg-text)">③ 半风化带（弱碱·REE溶解差·贫化）</text>
      <rect x="24" y="160" width="282" height="38" rx="4" fill="var(--svg-slate-soft)" stroke="var(--svg-stroke-strong)"/>
      <text x="165" y="184" text-anchor="middle" font-size="11" fill="var(--svg-muted)">④ 未风化基岩（花岗岩：REE 0.02~0.03%）</text>

      <!-- 红土型镍矿 -->
      <text x="475" y="26" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-green)">红土型镍矿（淋积矿床·新喀里多尼亚）</text>
      <rect x="334" y="38" width="282" height="34" rx="4" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="475" y="60" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">① 褐铁矿带（红土铁矿，豆状褐/针铁矿）</text>
      <rect x="334" y="74" width="282" height="34" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.8"/>
      <text x="475" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-brown)">② 粘土带（★硅酸镍富集）</text>
      <rect x="334" y="110" width="282" height="34" rx="4" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.8"/>
      <text x="475" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-green)">③ 残余土带（★硅镁镍矿/镍蛇纹石）</text>
      <rect x="334" y="146" width="282" height="26" rx="4" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="475" y="163" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">④ 氧化基岩带</text>
      <rect x="334" y="174" width="282" height="24" rx="4" fill="var(--svg-slate-soft)" stroke="var(--svg-stroke-strong)"/>
      <text x="475" y="190" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">⑤ 新鲜镁质超基性基岩</text>
    </svg>`
  },

  'fig-ch11-preservation': {
    title: '矿床变化与保存四级结果示意',
    source: '据第11章 1矿床综合研究和技术经济评价 P11–P14 绘制',
    caption: '矿床形成不是终点！构造抬升剥蚀、岩浆活动、变质和表生作用会把矿床改造成 Ⅰ~Ⅳ 四个级别。记住“保存好坏直接决定找矿成功率”。',
    svg: `<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="165" rx="8" fill="var(--svg-bg)"/>
      <rect x="18" y="24" width="142" height="118" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6"/>
      <text x="89" y="50" text-anchor="middle" font-size="15" font-weight="800" fill="var(--svg-green)">Ⅰ 级</text>
      <text x="89" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">变化轻微</text>
      <text x="89" y="98" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">地质特征与矿石量</text>
      <text x="89" y="116" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">基本完整保存</text>

      <rect x="172" y="24" width="142" height="118" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
      <text x="243" y="50" text-anchor="middle" font-size="15" font-weight="800" fill="var(--svg-blue)">Ⅱ 级</text>
      <text x="243" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">明显改造/缩小</text>
      <text x="243" y="98" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">部分保存部分破坏</text>
      <text x="243" y="116" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">可识别原生类型</text>

      <rect x="326" y="24" width="142" height="118" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="397" y="50" text-anchor="middle" font-size="15" font-weight="800" fill="var(--svg-brown)">Ⅲ 级</text>
      <text x="397" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">解体再堆积</text>
      <text x="397" y="98" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">原生解体，低洼区</text>
      <text x="397" y="116" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">形成砂矿/表生矿</text>

      <rect x="480" y="24" width="142" height="118" rx="8" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.6"/>
      <text x="551" y="50" text-anchor="middle" font-size="15" font-weight="800" fill="var(--svg-red)">Ⅳ 级</text>
      <text x="551" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">彻底破坏</text>
      <text x="551" y="98" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">矿质由富集</text>
      <text x="551" y="116" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">重新转为分散</text>
    </svg>`
  },

  'fig-ch10-series': {
    title: '成矿系列、成矿系统、成矿模式三者关系',
    source: '据第10章区域成矿研究2 P44–P59 绘制',
    caption: '三个概念别写混：成矿系列重在“成因联系的一组矿床”；成矿系统重在“源-运-储-变-保动力学要素”；成矿模式重在“图示化的典型规律与找矿模型”。',
    svg: `<svg viewBox="0 0 640 185" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="640" height="185" rx="8" fill="var(--svg-bg)"/>
      <rect x="18" y="24" width="188" height="136" rx="10" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
      <text x="112" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-blue)">成矿系列</text>
      <text x="112" y="72" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">程裕淇 / 陈毓川（1979）</text>
      <text x="112" y="98" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">一定地质作用在四维时空中</text>
      <text x="112" y="116" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">形成<tspan font-weight="700">有成因联系的一组矿床</tspan></text>
      <text x="112" y="140" text-anchor="middle" font-size="9.8" fill="var(--svg-blue)">例：斑岩-矽卡岩-脉型组合</text>

      <rect x="226" y="24" width="188" height="136" rx="10" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="320" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-brown)">成矿系统</text>
      <text x="320" y="72" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">翟裕生（1999）</text>
      <text x="320" y="98" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">从<tspan font-weight="700">源—运—储—变—保</tspan></text>
      <text x="320" y="116" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">看地质过程与成矿要素耦合</text>
      <text x="320" y="140" text-anchor="middle" font-size="9.8" fill="var(--svg-brown)">强调动态演化与复杂性整体</text>

      <rect x="434" y="24" width="188" height="136" rx="10" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6"/>
      <text x="528" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-green)">成矿模式</text>
      <text x="528" y="72" text-anchor="middle" font-size="10.2" fill="var(--svg-muted)">Cox &amp; Singer / 陈毓川</text>
      <text x="528" y="98" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">高度概括的<tspan font-weight="700">定性-定量图示</tspan></text>
      <text x="528" y="116" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">指导类比找矿（存在局限性）</text>
      <text x="528" y="140" text-anchor="middle" font-size="9.8" fill="var(--svg-green)">例：五层楼、斑岩铜矿模式</text>
    </svg>`
  }
};
