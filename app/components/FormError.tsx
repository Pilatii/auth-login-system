export function FormError({ message }: { message?: string }) {

	if (!message) return null;

	return (
		<p className="text-red-500 text-xs mt-1 font-medium">
			{message}
		</p>
	);
}