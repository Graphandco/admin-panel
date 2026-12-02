"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
   Accordion,
   AccordionContent,
   AccordionItem,
   AccordionTrigger,
} from "@/components/watermelon/accordion";

/**
 * Découpe le markdown par titres de niveau 2 (`## `) pour rendre chaque
 * grande rubrique dans une section repliable.
 */
function splitSections(markdown) {
   const lines = markdown.split("\n");
   const intro = [];
   const sections = [];
   let current = null;

   for (const line of lines) {
      if (/^##\s+/.test(line)) {
         if (current) sections.push(current);
         current = {
            title: line.replace(/^##\s+/, "").trim(),
            body: [],
         };
      } else if (current) {
         current.body.push(line);
      } else {
         intro.push(line);
      }
   }
   if (current) sections.push(current);

   const [first, ...rest] = sections;
   return {
      intro: intro.join("\n").trim(),
      title: first?.title ?? null,
      firstBody: first?.body.join("\n").trim() ?? "",
      sections: rest.map((s, i) => ({
         id: `section-${i}`,
         title: s.title,
         body: s.body.join("\n").trim(),
      })),
   };
}

const markdownClass =
   "prose prose-invert prose-slate max-w-none dark:prose-invert prose-pre:bg-muted prose-pre:border prose-pre:border-border prose-code:before:content-none prose-code:after:content-none prose-code:bg-muted prose-code:px-1 prose-code:rounded prose-code:py-0.5 prose-code:text-sm prose-table:text-sm";

export function CheatSheet({ content }) {
   const { intro, title, firstBody, sections } = splitSections(content);
   const allIds = sections.map((s) => s.id);

   return (
      <article className="max-w-none">
         {title ? (
            <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
         ) : null}

         {intro ? (
            <div className={markdownClass}>
               <ReactMarkdown remarkPlugins={[remarkGfm]}>{intro}</ReactMarkdown>
            </div>
         ) : null}

         {firstBody ? (
            <div className={markdownClass}>
               <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {firstBody}
               </ReactMarkdown>
            </div>
         ) : null}

         {sections.length > 0 ? (
            <Accordion
               type="multiple"
               defaultValue={allIds}
               className="mt-6 border-t border-border/60"
            >
               {sections.map((section) => (
                  <AccordionItem key={section.id} value={section.id}>
                     <AccordionTrigger className="text-base font-semibold text-white">
                        {section.title}
                     </AccordionTrigger>
                     <AccordionContent>
                        <div className={markdownClass}>
                           <ReactMarkdown remarkPlugins={[remarkGfm]}>
                              {section.body}
                           </ReactMarkdown>
                        </div>
                     </AccordionContent>
                  </AccordionItem>
               ))}
            </Accordion>
         ) : (
            <div className={markdownClass}>
               <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            </div>
         )}
      </article>
   );
}
