// Imported only by server components, so the icon package never reaches the browser.
import {
  siExpress, siGit, siGithub, siJavascript, siLaravel, siLinux, siMongodb, siMongoose, siMysql,
  siNextdotjs, siNginx, siNodedotjs, siPhp, siPm2, siPostman, siReact, siReacthookform, siRedis, siRedux, siRender,
  siTailwindcss, siTypescript, siVercel, siZod,
} from "simple-icons";

export const icons: Record<string, string> = {
  TypeScript: siTypescript.path,
  JavaScript: siJavascript.path,
  PHP: siPhp.path,
  "Next.js": siNextdotjs.path,
  React: siReact.path,
  "Tailwind CSS": siTailwindcss.path,
  "Redux Toolkit": siRedux.path,
  "React Hook Form": siReacthookform.path,
  Zod: siZod.path,
  "Node.js": siNodedotjs.path,
  Express: siExpress.path,
  Laravel: siLaravel.path,
  MySQL: siMysql.path,
  MongoDB: siMongodb.path,
  Mongoose: siMongoose.path,
  Redis: siRedis.path,
  Linux: siLinux.path,
  Nginx: siNginx.path,
  PM2: siPm2.path,
  Git: siGit.path,
  GitHub: siGithub.path,
  Postman: siPostman.path,
  Vercel: siVercel.path,
  Render: siRender.path,
};
