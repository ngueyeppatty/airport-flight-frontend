import PageHeader from "./PageHeader";

export default function ComingSoon({ icon, title }) {
  return (
    <div>
      <PageHeader icon={icon} title={title} subtitle={`The ${title} page will be built soon.`} />
      <div className="flex h-72 items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white text-slate-400">
        Content coming soon...
      </div>
    </div>
  );
}