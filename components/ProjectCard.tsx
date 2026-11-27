import Link from "next/link";
import { Play } from "lucide-react";
import { projectBg } from "@/lib/media";
import { snippet } from "@/lib/format";
import type { Project } from "@/lib/projects";

/** Portfolio card: image, category, title and a short description. */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link className="pj" href={`/portfolio/${project.slug}`}>
      <div className="pji" style={projectBg(project, "linear-gradient(#0000,#0000)", 800)} role="img" aria-label={project.title}>
        {project.youtubeId && <span className="pjp"><Play aria-hidden /></span>}
      </div>
      <div className="pjb">
        <small>{project.category}{project.client ? ` · ${project.client}` : ""}</small>
        <h3>{project.title}</h3>
        {project.description && <p>{snippet(project.description, 120)}</p>}
        <span className="pjm">View project</span>
      </div>
    </Link>
  );
}
