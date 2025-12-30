import clsx from 'clsx';
import { PageMetadata } from '@docusaurus/theme-common';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import DocPaginator from '@theme/DocPaginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import Heading from '@theme/Heading';
import styles from './EducationalComponents.module.css';

// This component is based on the default DocItem layout but customized for educational content
export default function EducationalLayout(props) {
  const { children, className } = props;
  const doc = useDoc();
  const { frontMatter, metadata } = doc;
  const { title, description } = metadata;
  const { wrapperClassName, hide_table_of_contents: hideTableOfContents } = frontMatter;

  return (
    <>
      <PageMetadata title={title} description={description} />
      <div className={clsx('container margin-vert--lg', wrapperClassName)}>
        <div className="row">
          <main
            className={clsx(
              'col',
              {
                'col--8': !hideTableOfContents,
                'col--9': hideTableOfContents,
              },
              className,
            )}
            itemScope
            itemType="http://schema.org/Article">
            <div className="padding-horiz--md">
              <DocVersionBanner />
              <DocVersionBadge />
              <DocBreadcrumbs />
              <div className={styles.educationalHeader}>
                <Heading as="h1">{title}</Heading>
              </div>
              {description && (
                <p className={styles.educationalDescription}>
                  {description}
                </p>
              )}
              <article itemProp="articleBody">{children}</article>
              <DocItemFooter />
              <DocPaginator />
            </div>
          </main>
        </div>
      </div>
    </>
  );
}