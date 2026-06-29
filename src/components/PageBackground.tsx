const PageBackground = () => {
  const backgroundLayers = [
    {
      key: 'left',
      className: 'page-background__image page-background__image--left',
      backgroundImage: 'var(--page-layer-left)',
    },
    {
      key: 'right',
      className: 'page-background__image page-background__image--right',
      backgroundImage: 'var(--page-layer-right)',
    },
    {
      key: 'bottom',
      className: 'page-background__image page-background__image--bottom',
      backgroundImage: 'var(--page-layer-bottom)',
    },
  ];

  return (
    <div className="page-background" aria-hidden="true">
      <div
        className="page-background__base"
        style={{ backgroundImage: 'var(--page-background-base)' }}
      />

      {backgroundLayers.map((layer) => (
        <div
          key={layer.key}
          className={layer.className}
          style={{ backgroundImage: layer.backgroundImage }}
        />
      ))}

      <div className="page-background__veil" />
    </div>
  );
};

export default PageBackground;
