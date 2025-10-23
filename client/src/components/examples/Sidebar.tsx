import Sidebar from '../Sidebar';

export default function SidebarExample() {
  return (
    <div className="h-screen">
      <Sidebar
        onFilter={(f) => console.log('Filter:', f)}
        onScore={() => console.log('Score clicked')}
        onUpload={(f) => console.log('Upload:', f.name)}
      />
    </div>
  );
}
