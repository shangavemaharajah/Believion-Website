import { Card } from "@/components/ui/card"

// Animation classes for fade in
export const fadeIn = "animate-fadeIn"

// Animation classes for fade in up
export const fadeInUp = "animate-fadeInUp"

// Animation classes for fade in down
export const fadeInDown = "animate-fadeInDown"

// Animation classes for fade in left
export const fadeInLeft = "animate-fadeInLeft"

// Animation classes for fade in right
export const fadeInRight = "animate-fadeInRight"

// Animation classes for scale in
export const scaleIn = "animate-scaleIn"

// Animation classes for stagger container
export const staggerContainer = "animate-stagger"

// Animation classes for page transition
export const pageTransition = "animate-pageTransition"

// Higher-order component to add animation to any component
export const withAnimation = (Component, animationClass) => {
  return (props) => (
    <div className={animationClass}>
      <Component {...props} />
    </div>
  )
}

// Animated card component
export const AnimatedCard = (props) => (
  <div className={scaleIn}>
    <Card {...props} />
  </div>
)

// Animated section component
export const AnimatedSection = ({ children, animation = fadeInUp, ...props }) => (
  <section className={animation} {...props}>
    {children}
  </section>
)