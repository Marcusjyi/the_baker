const q = (id, w = 400) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`

export const images = {
  livingRoom: q('photo-1600210492486-724fe5c67fb0', 800),
  vacuum: q('photo-1585421514738-01798e348b17', 400),
  technician: q('photo-1581578731548-c64695cc6952', 600),
  airQuality: q('photo-1558002038-1055907df827', 400),
  airQualityAlt: q('photo-1581092160562-40aa08e78837', 400),
  heater: q('photo-1621905251189-08b45d6a269e', 400),
  ventilation: q('photo-1600607687644-c7171b42498f', 400),
  cleaning: q('photo-1581578731548-c64695cc6952', 400),
  diffuser: q('photo-1602928321679-560bb453f190', 400),
  clock: q('photo-1495364141860-b0d03eccd065', 300),
  remodeling: q('photo-1562259949-e8e7689d7828', 300),
  consultation: q('photo-1573497019940-1c28c88b4f3e', 300),
  smartphone: q('photo-1512941937669-90a1b58e7e9c', 300),
  franchise: q('photo-1552664730-d307ca884978', 300),
  gift: q('photo-1615529328331-f8917597711f', 300),
  office: q('photo-1497366216548-37526070297c', 400),
}
