import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Focus on What Matters',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Guides learners through the foundational ideas of Physical AI
      and Human Robotics, including perception, motion, control, and safe
      human-robot interaction, helping students build understanding step by step.
      </>
    ),
  },
  {
    title: 'Foundations of Physical AIt',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Introduces the core principles of Physical AI, explaining how
        intelligence emerges through perception, motion, and interaction
        with the physical world.
      </>
    ),
  },
  {
    title: 'Human–Robot Interaction',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Focuses on safe and effective collaboration between humans and robots,
        covering sensing, decision-making, control systems, and real-world
        interaction scenarios.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => 
            <Feature key={idx} {...props} />
          )}
        </div>
      </div>
    </section>
  );
}
