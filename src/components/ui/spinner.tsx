import * as React from "react"
import { RotatingLines } from "react-loader-spinner"

interface LoaderProps{
    width?: string,
    color?: string,
    strokeWidth?: string,
    isVisible?: boolean,
    className?: string
}

const LoadingSpinner = ({width,color,strokeWidth,isVisible,className, ...props}: LoaderProps) =>{ 
    return (
    <div className={`flex flex-row justify-center items-center flex-1 ${className}`}>
      <RotatingLines
        strokeColor={color ? color : 'grey'}
        strokeWidth={strokeWidth?strokeWidth:"5"}
        width={width ?width : '98'}
        visible={isVisible?isVisible:false}
        {...props}
      />
    </div>
)}

export default LoadingSpinner
