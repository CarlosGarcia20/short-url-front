import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

export default function alertDialog(title: string) {
    return MySwal.fire({
        title: title,
        theme: 'dark',
        position: "center",
        icon: "warning",
        showConfirmButton: true,
        showCancelButton: true,
        confirmButtonColor: '#F40B0B',
        cancelButtonColor: '#0B3AF4',
        confirmButtonText: 'Confirmar',
        cancelButtonText: 'Cancelar'
    })
}