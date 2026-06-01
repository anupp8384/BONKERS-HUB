import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Menu.css'

const menuGroups = [
  {
    title: 'Pizzeria',
    items: [
      ['Cheese & Corn', '99'],
      ['Paneer Paprika', '109'],
      ['Chicken Cheese', '129'],
      ['Veg Supreme', '119'],
    ],
  },
  {
    title: 'Pasta',
    items: [
      ['Mexican Pasta', '79'],
      ['Cheesy Macaroni Pasta', '89'],
      ['Veg Pasta', '69'],
      ['Cheese & Corn Pasta', '99'],
      ['Egg Cheese Pasta', '99'],
    ],
  },
  {
    title: 'Burgers',
    items: [
      ['Classic Veg Burger', '69'],
      ['Chicken Burger', '99'],
      ['Egg Burger', '79'],
      ['Paneer Burger', '89'],
      ['Egg with Chicken Burger', '109'],
      ['Crispy Chicken Burger', '109'],
    ],
  },
  {
    title: 'French Fries',
    items: [
      ['Classic Salt Fries', '59'],
      ['Peri Peri Fries', '69'],
      ['Mexican Madness Fries', '79'],
      ['Dragon Breath Fries', '99'],
      ['Loaded Fries', '120'],
      ['Honey Chilli Fries', '99'],
      ['Korean Fries', '120'],
    ],
  },
  {
    title: 'Rice Bowl',
    items: [
      ['Paneer Rice Bowl', '149'],
      ['Egg Rice Bowl', '139'],
      ['Chicken Popcorn Rice Bowl', '149'],
      ['Korean Chicken Rice Bowl', '169'],
      ['Chicken Wings Rice Bowl', '159'],
      ['Chicken with Egg Rice Bowl', '169'],
    ],
  },
  {
    title: 'Veg Bites',
    items: [
      ['Smilies', '79'],
      ['Veg Nuggets', '79'],
      ['Cheese Ball', '89'],
      ['Paneer Sticks', '99'],
      ['Cheese Popcorn', '60'],
      ['Veg Momos', '79'],
      ['Cup Noodles', '60'],
      ['Jalapino Bites', '79'],
      ['Cheese Corn Triangle', '89'],
    ],
  },
  {
    title: 'Mojitos',
    items: [
      ['Blue Ocean Mojito', '48'],
      ['Virgin Mojito', '48'],
      ['Sunrise Mojito', '58'],
      ['Sex on the Beach', '58'],
      ['Orange Splash', '48'],
    ],
  },
  {
    title: 'Chicken Bites',
    items: [
      ['Omelet', '49'],
      ['Cheese Omelet', '69'],
      ['Chicken Nuggets', '99'],
      ['Chicken Popcorn', '99'],
      ['Fried Chicken', '149'],
      ['Spicy Wings', '149'],
      ['Korean Wing', '159'],
      ['Korean Fried Chicken', '169'],
      ['Loaded Chicken Fries', '189'],
      ['Chicken Cheese Ball', '99'],
    ],
  },
]

const addOns = [
  ['Extra Cheese', '10'],
  ['Extra Veggies', '10'],
]

const combos = [
  ['Combo 1', 'Fries + Coke', '59'],
  ['Combo 2', 'Fries + Mojito', '69'],
]

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.08,
    },
  },
}

const rowVariants = {
  hidden: { opacity: 0, x: -14 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.38, ease: [0.23, 1, 0.32, 1] },
  },
}

export default function Menu() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section className="menu-section section noise-overlay" id="menu" ref={sectionRef}>
      <div className="container">
        <div className="menu-header">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            Play More. Style More. Enjoy More.
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          >
            MENU
          </motion.h2>
        </div>

        <div className="menu-grid">
          {menuGroups.map((group, groupIndex) => (
            <motion.article
              className="menu-card"
              key={group.title}
              initial={{ opacity: 0, y: 36 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: 0.12 + groupIndex * 0.07,
                ease: [0.23, 1, 0.32, 1],
              }}
              whileHover={{ y: -8, scale: 1.015 }}
            >
              <h4>{group.title}</h4>
              <motion.ul
                variants={listVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
              >
                {group.items.map(([name, price]) => (
                  <motion.li variants={rowVariants} key={`${group.title}-${name}`}>
                    <span>{name}</span>
                    <strong>Rs {price}</strong>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="menu-extras"
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.55, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.div className="menu-extra-panel" whileHover={{ y: -5 }}>
            <h4>Add On</h4>
            {addOns.map(([name, price]) => (
              <motion.div
                className="menu-extra-row"
                key={name}
                variants={rowVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
              >
                <span>{name}</span>
                <strong>Rs {price}</strong>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="menu-extra-panel menu-combos" whileHover={{ y: -5 }}>
            <h4>Combos</h4>
            {combos.map(([name, detail, price]) => (
              <motion.div
                className="menu-extra-row"
                key={name}
                variants={rowVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
              >
                <span>
                  <b>{name}</b> {detail}
                </span>
                <strong>Rs {price}</strong>
              </motion.div>
            ))}
          </motion.div>

          <p>Parcel charges Rs 5 on every item.</p>
        </motion.div>
      </div>
    </section>
  )
}
