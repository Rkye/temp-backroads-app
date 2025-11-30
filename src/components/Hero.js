import Title from './Title'

const Hero = () => {
  return (
    <div>
      <section className="hero" id="home">
      <div className="hero-banner">
        <Title title='continue exploring' />
        <h1></h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
          explicabo debitis est autem dicta.
        </p>
        <a href="#tours" className="btn hero-btn">explore tours</a>
      </div>
    </section>
    </div>
  )
}

export default Hero
