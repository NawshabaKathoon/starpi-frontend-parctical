// Reusable title + orange line + subtitle (used by most sections)
function SectionTitle({ title, subTitle }) {
  return (
    <>
      <h2 className="title">{title}</h2>
      <div className="line"></div>
      <p className="sub-title">{subTitle}</p>
    </>
  );
}

export default SectionTitle;
