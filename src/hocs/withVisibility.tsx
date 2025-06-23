interface WithVisibilityProps {
  isVisible?: boolean;
}

function withVisibility<P extends object>(
  WrappedComponent: React.ComponentType<P>,
) {
  type Props = P & WithVisibilityProps;

  return function ComponentWithVisibility(props: Props) {
    const { isVisible = true, ...restProps } = props;

    if (!isVisible) return null;

    return <WrappedComponent {...(restProps as P)} />;
  };
}

export default withVisibility;
