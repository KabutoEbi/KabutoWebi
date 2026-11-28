export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-teal-500 px-4 py-5 text-center text-white">
      <small className="text-sm font-medium">
        &copy; {new Date().getFullYear()} KabutoEbi. All Rights Reserved.
      </small>
    </footer>
  );
}