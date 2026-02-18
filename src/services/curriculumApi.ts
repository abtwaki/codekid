/**
 * Fetches course structure and challenge metadata from freeCodeCamp Curriculum GraphQL API.
 * Content is from freeCodeCamp (freecodecamp.org) - free and reliable.
 * API: https://curriculum-db.freecodecamp.org/
 */

const API_URL = 'https://curriculum-db.freecodecamp.org/graphql';

export interface FCCSuperblock {
  dashedName: string;
  title: string;
  blocks?: string[];
  challenges?: { id: string; title: string }[];
}

export interface FCCBlock {
  dashedName: string;
  title: string;
  superblocks?: { dashedName: string; title: string }[];
}

export interface FCCModule {
  dashedName: string;
  moduleType?: string;
  blockObjects?: {
    title: string;
    challenges: { id: string; title: string }[];
  }[];
}

export interface FCCChapter {
  dashedName: string;
  modules?: FCCModule[];
}

async function graphql<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0]?.message || 'GraphQL error');
  return json.data as T;
}

/** Get responsive-web-design and javascript superblocks for HTML/CSS/JS */
export async function getCurriculumOverview(): Promise<{ superblocks: string[]; certifications: unknown }> {
  const data = await graphql<{ curriculum: { superblocks: string[]; certifications: unknown } }>(`
    query {
      curriculum {
        superblocks
        certifications
      }
    }
  `);
  return data.curriculum;
}

/** Get blocks and challenge titles for a superblock (e.g. responsive-web-design, javascript) */
export async function getSuperblock(dashedName: string): Promise<FCCSuperblock | null> {
  const data = await graphql<{ superblock: FCCSuperblock | null }>(`
    query($dashedName: String!) {
      superblock(dashedName: $dashedName) {
        title
        dashedName
        blocks
        challenges {
          id
          title
        }
      }
    }
  `, { dashedName });
  return data.superblock;
}

/** Get modules for a chapter (e.g. html, css, javascript) */
export async function getModules(chapterDashedName: string): Promise<FCCModule[]> {
  const data = await graphql<{ modules: FCCModule[] }>(`
    query($chapterDashedName: String!) {
      modules(chapterDashedName: $chapterDashedName) {
        dashedName
        moduleType
        blockObjects {
          title
          challenges {
            id
            title
          }
        }
      }
    }
  `, { chapterDashedName });
  return data.modules || [];
}

/** Fetch HTML, CSS, and JavaScript curriculum for our app (child-friendly subset) */
export async function fetchWebDevCurriculum(): Promise<{
  html: { title: string; blocks: string[]; challenges: { id: string; title: string }[] };
  css: { title: string; blocks: string[]; challenges: { id: string; title: string }[] };
  js: { title: string; blocks: string[]; challenges: { id: string; title: string }[] };
}> {
  const [responsive, javascript] = await Promise.all([
    getSuperblock('responsive-web-design'),
    getSuperblock('javascript-algorithms-and-data-structures'),
  ]);

  const html = responsive
    ? {
        title: responsive.title,
        blocks: responsive.blocks || [],
        challenges: responsive.challenges || [],
      }
    : { title: 'Responsive Web Design', blocks: [], challenges: [] };

  const css = { title: 'CSS', blocks: html.blocks, challenges: html.challenges };

  const js = javascript
    ? {
        title: javascript.title,
        blocks: javascript.blocks || [],
        challenges: javascript.challenges || [],
      }
    : { title: 'JavaScript', blocks: [], challenges: [] };

  return { html, css, js };
}
