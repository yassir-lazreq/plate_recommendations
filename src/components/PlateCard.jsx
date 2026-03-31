function PlateCard(props) {
    const { name, price, description, is_available } = props;

        return (
        <div className="mb-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">{name}</h2>
            <p className="mt-2 text-slate-600">{description}</p>
            <p className="mt-3 text-lg font-bold text-slate-800">
                Prix : {price} EUR
            </p>
            {is_available && (
                <span className="mt-3 inline-block rounded-full bg-emerald-600 px-3 py-1 text-sm font-medium text-white">
                    Disponible
                </span>
            )}
        </div>
    )
}

export default PlateCard
