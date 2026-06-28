export default function About() {
  return (
    <section className="prose prose-invert max-w-2xl">
      <h2 className="text-3xl font-bold">How it works</h2>
      <p className="text-slate-300 mt-3">
        CloudGames is a cloud-hosted arcade modeled on the CloudPlay reference project.
        Gameplay is <strong>turn-based state over REST</strong> — there is no video
        streaming.
      </p>
      <ol className="mt-4 space-y-2 text-slate-300 list-decimal list-inside">
        <li>The frontend starts a session via the FastAPI backend.</li>
        <li>
          The backend stores board state, current turn, and winner in DynamoDB (with a
          TTL for cleanup).
        </li>
        <li>Players submit moves; the server validates them authoritatively.</li>
        <li>Each client polls the session to pick up the opponent&apos;s move.</li>
        <li>
          In production, traffic routes through an AWS Application Load Balancer to
          healthy EC2 instances in an Auto Scaling Group.
        </li>
      </ol>
      <p className="mt-4 text-slate-400 text-sm">
        Stack: React · Vite · Tailwind · FastAPI · Boto3 · DynamoDB · EC2 · ALB · ASG ·
        Terraform.
      </p>
    </section>
  );
}
